# import sqlite3
# conn=sqlite3.connect('tickets.db')
# cursor = conn.cursor()
# cursor.execute("SELECT * FROM tickets")
# rows=cursor.fetchall()
# for row in rows:
#     print(row)
# conn.close()


import sqlite3
conn = sqlite3.connect("tickets.db")
cursor = conn.cursor()
cursor.execute(
    "PRAGMA table_info(tickets)"
)
print(cursor.fetchall())


# import os
# import sqlite3

# db_filename="tickets.db"

# if os.path.exists(db_filename):
#     os.remove(db_filename)
#     print(f"Database erased")
# else:
#     print("database remains")