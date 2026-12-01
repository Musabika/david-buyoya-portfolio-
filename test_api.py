"""End-to-end check of the portfolio server.

Starts the server on a spare port with a throwaway database, then checks the
public endpoints, the admin login, and that private data stays private.

Run:  python test_api.py
"""
import json
import os
import socketserver
import tempfile
import threading
import time
import urllib.error
import urllib.request

import server

HERE = os.path.dirname(os.path.abspath(__file__))
os.chdir(HERE)
server.DB_FILE = os.path.join(tempfile.mkdtemp(), "test.sqlite")
server.init_db()


class ReusableTCPServer(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


httpd = ReusableTCPServer(("127.0.0.1", 0), server.DynamicPortfolioHandler)
BASE = f"http://127.0.0.1:{httpd.server_address[1]}"
threading.Thread(target=httpd.serve_forever, daemon=True).start()
time.sleep(0.3)

failures = []


def call(path, method="GET", body=None, token=None):
    headers = {"Content-Type": "application/json"}
    if token:
        headers["Authorization"] = "Bearer " + token
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(BASE + path, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req) as res:
            raw = res.read()
            status = res.status
    except urllib.error.HTTPError as err:
        raw = err.read()
        status = err.code
    try:
        return status, json.loads(raw or b"{}")
    except ValueError:
        return status, raw


def check(name, condition):
    print(("PASS " if condition else "FAIL ") + name)
    if not condition:
        failures.append(name)


# --- Public site ---------------------------------------------------------
status, data = call("/api/data")
check("public data loads", status == 200 and data["profile"]["name"] == "David Buyoya")
check("ORCID link is set", data["profile"].get("orcid") == "https://orcid.org/0009-0007-4643-2086")
check("password hash is never sent", not any("password" in k for k in data["profile"]))
check("index page is served", call("/")[0] == 200)
check("stylesheet is served", call("/css/style.css")[0] == 200)

# --- Private files are not downloadable -----------------------------------
for path in ("/server.py", "/database.sqlite", "/PORTFOLIO.md", "/run.bat", "/js/../server.py"):
    check(f"{path} is hidden", call(path)[0] == 404)

# --- No fake data in a fresh database -------------------------------------
check("no fake visitors seeded", server.get_db().execute("SELECT COUNT(*) FROM analytics").fetchone()[0] == 0)
check("no sample messages seeded", server.get_db().execute("SELECT COUNT(*) FROM messages").fetchone()[0] == 0)

# --- Visitors can track and contact ---------------------------------------
check("tracking works", call("/api/track", "POST", {"type": "click", "target": "test"})[1].get("status") == "tracked")
status, _ = call("/api/contact", "POST", {"name": "Test", "email": "test@example.com", "message": "Hello David"})
check("contact form saves", status == 200)
status, _ = call("/api/contact", "POST", {"name": "", "email": "bad", "message": ""})
check("empty contact form is rejected", status == 400)

# --- Admin endpoints need a login -----------------------------------------
check("messages need login", call("/api/messages")[0] == 401)
check("analytics need login", call("/api/analytics")[0] == 401)
check("adding a blog needs login", call("/api/blogs", "POST", {"title": "x"})[0] == 401)
check("editing profile needs login", call("/api/profile", "POST", {"name": "Hacker"})[0] == 401)
check("deleting needs login", call("/api/blogs/1", "DELETE")[0] == 401)
check("old fixed token is rejected", call("/api/messages", token="admin-session-active")[0] == 401)
check("wrong password is rejected", call("/api/login", "POST", {"password": "wrong"})[0] == 401)

# --- Logged-in admin --------------------------------------------------------
status, login = call("/api/login", "POST", {"password": "admin"})
token = login.get("token")
check("login with default password works", status == 200 and token)
check("default password is flagged", login.get("default_password") is True)

status, msgs = call("/api/messages", token=token)
check("admin can read messages", status == 200 and len(msgs) == 1)
check("admin can see analytics", call("/api/analytics", token=token)[0] == 200)
check("admin can add a blog", call("/api/blogs", "POST", {"title": "Test post"}, token)[0] == 200)
check("admin can mark message read", call(f"/api/messages/{msgs[0]['id']}/read", "POST", {}, token)[0] == 200)

call("/api/profile", "POST", {"name": "David Buyoya", "admin_password_hash": "x"}, token)
row = server.get_db().execute("SELECT value FROM profile WHERE key='admin_password_hash'").fetchone()[0]
check("profile editor cannot overwrite the password", row != "x")

check("social link saves",
      call("/api/profile", "POST", {"linkedin": "https://www.linkedin.com/in/example"}, token)[0] == 200
      and call("/api/data")[1]["profile"].get("linkedin") == "https://www.linkedin.com/in/example")
check("unsafe social link is rejected",
      call("/api/profile", "POST", {"facebook": "javascript:alert(1)"}, token)[0] == 400)

check("short new password rejected",
      call("/api/change-password", "POST", {"current_password": "admin", "new_password": "short"}, token)[0] == 400)
check("password change works",
      call("/api/change-password", "POST", {"current_password": "admin", "new_password": "ants-of-rwanda"}, token)[0] == 200)
check("old password stops working", call("/api/login", "POST", {"password": "admin"})[0] == 401)
check("new password works", call("/api/login", "POST", {"password": "ants-of-rwanda"})[0] == 200)

call("/api/logout", "POST", {}, token)
check("logout ends the session", call("/api/messages", token=token)[0] == 401)

httpd.shutdown()
print()
if failures:
    print(f"{len(failures)} check(s) failed: {', '.join(failures)}")
    raise SystemExit(1)
print("All checks passed.")
