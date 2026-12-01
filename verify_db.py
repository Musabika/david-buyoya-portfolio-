import os
import sys
import sqlite3

# Test database initialization
import server
server.init_db()
print("Database initialized successfully.")

conn = sqlite3.connect('database.sqlite')
cursor = conn.cursor()

tables = cursor.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()
print("Tables:", [t[0] for t in tables])

for tbl in ['profile', 'blogs', 'publications', 'analytics', 'messages']:
    cnt = cursor.execute(f"SELECT COUNT(*) FROM {tbl}").fetchone()[0]
    print(f"Table '{tbl}' row count: {cnt}")

conn.close()
print("ALL VERIFICATIONS PASSED!")
