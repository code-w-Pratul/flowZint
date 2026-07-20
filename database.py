import sqlite3

try:
    import pandas as pd
except ImportError:  # pragma: no cover - optional dependency for Excel export
    pd = None


def normalize_priority(priority):
    if not priority:
        return "Medium"

    normalized = str(priority).strip().lower()

    if normalized in {"high", "h"}:
        return "High"
    if normalized in {"medium", "med", "m"}:
        return "Medium"
    if normalized in {"low", "l"}:
        return "Low"

    return priority.strip().title()


def normalize_status(status):
    if not status:
        return "Open"

    normalized = str(status).strip().lower()

    if normalized in {"open", "o", "new"}:
        return "Open"
    if normalized in {"resolved", "resolve", "solved", "closed", "done", "complete", "completed", "s"}:
        return "Resolved"
    if normalized in {"in progress", "in-progress", "progress", "working"}:
        return "In Progress"

    return str(status).strip().title()


def init_db():

    conn = sqlite3.connect("tickets.db")

    cursor = conn.cursor()

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS tickets (
        ticket_id TEXT PRIMARY KEY,
        complaint TEXT,
        sentiment TEXT,
        category TEXT,
        priority TEXT,
        department TEXT,
        status TEXT DEFAULT 'open',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,          
        suggested_response TEXT
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS status_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ticket_id TEXT,
        status TEXT,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )
    """)

    conn.commit()
    conn.close()

def save_ticket(ticket, complaint):

    conn = sqlite3.connect("tickets.db")

    cursor = conn.cursor()

    normalized_priority = normalize_priority(ticket.get("priority"))
    normalized_status = normalize_status(ticket.get("status"))

    cursor.execute("""
    INSERT INTO tickets (
        ticket_id,
        complaint,
        sentiment,
        category,
        priority,
        department,
        status,
        suggested_response
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        ticket["ticket_id"],
        complaint,
        ticket["sentiment"],
        ticket["category"],
        normalized_priority,
        ticket["department"],
        normalized_status,
        ticket["suggested_response"]
    ))

    cursor.execute("""
    INSERT INTO status_history (ticket_id, status)
    VALUES (?, ?)
    """, (
        ticket["ticket_id"],
        normalized_status
    ))

    conn.commit()
    conn.close()

def get_tickets():

    conn = sqlite3.connect("tickets.db")

    cursor = conn.cursor()

    cursor.execute("SELECT * FROM tickets")

    rows = cursor.fetchall()

    conn.close()

    normalized_rows = []
    for row in rows:
        normalized_row = list(row)
        normalized_row[4] = normalize_priority(normalized_row[4])
        normalized_row[6] = normalize_status(normalized_row[6])
        normalized_rows.append(tuple(normalized_row))

    return normalized_rows

def update_ticket_status(ticket_id, status):

    conn = sqlite3.connect("tickets.db")
    cursor = conn.cursor()

    normalized_status = normalize_status(status)

    cursor.execute("""
    UPDATE tickets
    SET status = ?
    WHERE ticket_id = ?
    """, (normalized_status, ticket_id))

    # Add history entry
    cursor.execute("""
    INSERT INTO status_history (ticket_id, status)
    VALUES (?, ?)
    """, (ticket_id, normalized_status))

    conn.commit()
    conn.close()

def get_ticket(ticket_id):
    conn = sqlite3.connect("tickets.db")

    cursor = conn.cursor()

    cursor.execute(
        "SELECT * FROM tickets WHERE ticket_id=?",
        (ticket_id,)
    )

    row = cursor.fetchone()

    conn.close()

    if row is None:
        return None

    normalized_row = list(row)
    normalized_row[4] = normalize_priority(normalized_row[4])
    normalized_row[6] = normalize_status(normalized_row[6])

    return tuple(normalized_row)

def get_ticket_history(ticket_id):

    conn = sqlite3.connect("tickets.db")
    cursor = conn.cursor()

    cursor.execute("""
    SELECT status, timestamp
    FROM status_history
    WHERE ticket_id = ?
    ORDER BY timestamp
    """, (ticket_id,))

    rows = cursor.fetchall()

    conn.close()

    return rows

def search_tickets(query):

    conn = sqlite3.connect("tickets.db")

    cursor = conn.cursor()

    cursor.execute("""
    SELECT * FROM tickets
    WHERE complaint LIKE ?
    OR category LIKE ?
    OR department LIKE ?
    """, (
        f"%{query}%",
        f"%{query}%",
        f"%{query}%"
    ))

    rows = cursor.fetchall()

    conn.close()

    normalized_rows = []
    for row in rows:
        normalized_row = list(row)
        normalized_row[4] = normalize_priority(normalized_row[4])
        normalized_row[6] = normalize_status(normalized_row[6])
        normalized_rows.append(tuple(normalized_row))

    return normalized_rows


def export_to_Excel():
    if pd is None:
        raise ImportError("pandas is required to export Excel reports")

    conn = sqlite3.connect("tickets.db")

    df = pd.read_sql_query(
        "SELECT * FROM tickets",
        conn
    )

    filename = "tickets_report.xlsx"

    df.to_excel(filename, index=False)

    conn.close()

    return filename