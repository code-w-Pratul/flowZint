import sqlite3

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
        suggested_response TEXT
    )
    """)

    conn.commit()
    conn.close()

def save_ticket(ticket, complaint):

    conn = sqlite3.connect("tickets.db")

    cursor = conn.cursor()

    cursor.execute("""
    INSERT INTO tickets VALUES
    (?, ?, ?, ?, ?, ?, ?)
    """, (
        ticket["ticket_id"],
        complaint,
        ticket["sentiment"],
        ticket["category"],
        ticket["priority"],
        ticket["department"],
        ticket["suggested_response"]
    ))

    conn.commit()
    conn.close()

def get_tickets():

    conn = sqlite3.connect("tickets.db")

    cursor = conn.cursor()

    cursor.execute("SELECT * FROM tickets")

    rows = cursor.fetchall()

    conn.close()

    return rows