import sqlite3
import os

db_path = "D:/Projects/Devpod/backend/devpod.db"
if not os.path.exists(db_path):
    print("Database file does not exist at", db_path)
else:
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
    tables = [t[0] for t in cursor.fetchall()]
    print("Tables in DB:", tables)
    conn.close()
