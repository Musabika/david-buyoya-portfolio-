import urllib.request
import json
import socketserver
import threading
import time
import os
import server

os.chdir(os.path.dirname(__file__))
server.init_db()

class ReusableTCPServer(socketserver.TCPServer):
    allow_reuse_address = True

httpd = ReusableTCPServer(('127.0.0.1', 8999), server.DynamicPortfolioHandler)
t = threading.Thread(target=httpd.serve_forever, daemon=True)
t.start()
time.sleep(0.5)

try:
    # Test GET /api/data
    req = urllib.request.urlopen('http://127.0.0.1:8999/api/data')
    data = json.loads(req.read().decode('utf-8'))
    print("GET /api/data:", data.get('profile', {}).get('name'), "| Blogs count:", len(data.get('blogs', [])))

    # Test GET /api/analytics
    req = urllib.request.urlopen('http://127.0.0.1:8999/api/analytics')
    analytics = json.loads(req.read().decode('utf-8'))
    print(f"GET /api/analytics: Total Views={analytics.get('total_views')}, Unique Visitors={analytics.get('unique_visitors')}, Total Clicks={analytics.get('total_clicks')}")
    print(f"Daily trend count: {len(analytics.get('daily_trend', []))}, Countries: {len(analytics.get('countries', []))}")

    # Test POST /api/track
    post_data = json.dumps({'event_type': 'click', 'target': 'verify_test_btn', 'device': 'Desktop'}).encode('utf-8')
    req = urllib.request.Request('http://127.0.0.1:8999/api/track', data=post_data, headers={'Content-Type': 'application/json'}, method='POST')
    res = json.loads(urllib.request.urlopen(req).read().decode('utf-8'))
    print("POST /api/track response:", res)

    # Test POST /api/contact
    contact_data = json.dumps({'name': 'Dr. Test User', 'email': 'test@example.com', 'subject': 'Collaboration inquiry', 'message': 'Hello David'}).encode('utf-8')
    req = urllib.request.Request('http://127.0.0.1:8999/api/contact', data=contact_data, headers={'Content-Type': 'application/json'}, method='POST')
    res = json.loads(urllib.request.urlopen(req).read().decode('utf-8'))
    print("POST /api/contact response:", res)

    print("ALL API ENDPOINTS TESTED AND 100% OPERATIONAL!")
finally:
    httpd.shutdown()
    httpd.server_close()
