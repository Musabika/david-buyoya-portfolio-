import sys
import http.server
if hasattr(sys.stdout, 'reconfigure'):
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass
import socketserver
import json
import sqlite3
import os
import urllib.parse
from datetime import datetime, timedelta

PORT = 8000
DB_FILE = os.path.join(os.path.dirname(__file__), "database.sqlite")

def get_db():
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    c = conn.cursor()

    # Create tables
    c.execute("""
    CREATE TABLE IF NOT EXISTS profile (
        key TEXT PRIMARY KEY,
        value TEXT
    )
    """)

    c.execute("""
    CREATE TABLE IF NOT EXISTS blogs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        slug TEXT,
        category TEXT,
        author TEXT,
        summary TEXT,
        content TEXT,
        image_url TEXT,
        read_time TEXT,
        views INTEGER DEFAULT 0,
        status TEXT DEFAULT 'published',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
    """)

    c.execute("""
    CREATE TABLE IF NOT EXISTS publications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        journal TEXT,
        year TEXT,
        authors TEXT,
        doi TEXT,
        abstract TEXT,
        sponsor TEXT,
        tag TEXT,
        pdf_url TEXT,
        clicks INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
    """)

    c.execute("""
    CREATE TABLE IF NOT EXISTS field_projects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        period TEXT,
        role TEXT,
        institution TEXT,
        location TEXT,
        description TEXT,
        image_url TEXT,
        status TEXT DEFAULT 'completed',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
    """)

    c.execute("""
    CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        subject TEXT,
        message TEXT,
        is_read INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
    """)

    c.execute("""
    CREATE TABLE IF NOT EXISTS analytics (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        type TEXT,
        target TEXT,
        ip TEXT,
        user_agent TEXT,
        device TEXT,
        country TEXT,
        city TEXT,
        referrer TEXT,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )
    """)

    # Seed profile if empty
    c.execute("SELECT COUNT(*) FROM profile")
    if c.fetchone()[0] == 0:
        default_profile = {
            "name": "David Buyoya",
            "title": "UR-CoEB Research Fellow & Biodiversity Specialist",
            "institution": "Centre of Excellence in Biodiversity and Natural Resource Management (CoEB), University of Rwanda",
            "email": "davidbuyoya@gmail.com",
            "phone": "+250 782 079 199",
            "location": "Kigali / Huye, Rwanda",
            "admin_password": "admin",
            "bio": "MSc Candidate in Biodiversity Conservation & Natural Resources Management and UR-CoEB Research Fellow dedicated to ecological monitoring, ant and terrestrial arthropod taxonomy, landscape integrity assessments, and ecosystem restoration across Rwanda and the Albertine Rift."
        }
        for k, v in default_profile.items():
            c.execute("INSERT INTO profile (key, value) VALUES (?, ?)", (k, v))

    # Seed publications if empty
    c.execute("SELECT COUNT(*) FROM publications")
    if c.fetchone()[0] == 0:
        c.execute("""
        INSERT INTO publications (title, journal, year, authors, doi, abstract, sponsor, tag, pdf_url, clicks)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            "Assessment of Biodiversity and Water Quality of Mukura Forest and Biosphere Reserve, Western Rwanda",
            "Rwanda Journal of Engineering, Science, Technology and Environment (RJESTE)",
            "2024",
            "David Buyoya, et al. (Collaborative CoEB Research Team)",
            "https://dx.doi.org/10.4314/rjeste.v7i2.7",
            "Exhaustive limnological and multi-taxa biodiversity assessment evaluating water catchment health, aquatic macroinvertebrates, and vegetative cover in the high-altitude Mukura Biosphere Reserve.",
            "Funded by UNESCO Biosphere Reserve Initiative",
            "Peer-Reviewed Article",
            "https://dx.doi.org/10.4314/rjeste.v7i2.7",
            142
        ))

    # Seed blogs if empty
    c.execute("SELECT COUNT(*) FROM blogs")
    if c.fetchone()[0] == 0:
        blogs_seed = [
            (
                "Ant Taxonomy & Bio-indicators in the Albertine Rift",
                "ant-taxonomy-albertine-rift",
                "Taxonomy & Myrmecology",
                "David Buyoya",
                "Insights from specialized training with the Royal Belgian Institute of Natural Sciences on diagnostic keys and ant ecological roles.",
                """Ants (Hymenoptera: Formicidae) represent one of the most ecologically influential terrestrial groups on the African continent. Serving as soil aerators, seed dispersers, and apex invertebrate predators, their community composition offers critical diagnostic clues regarding forest recovery and soil health.

During our intensive capacity-building course with the Belgian National Focal Point to the Global Taxonomy Initiative (GTI) and the Royal Belgian Institute of Natural Sciences, we examined diagnostic morphological characters across major African subfamilies: Dorylinae, Myrmicinae, Ponerinae, and Formicinae.

Using precision micro-dissection and point-mounting techniques, we assembled reference collections from Rwandan remnant forests. Monitoring the presence of cryptic leaf-litter foragers versus opportunistic open-ground species provides a quantifiable index of ecological integrity across restored agricultural matrices.""",
                "https://images.unsplash.com/photo-1598454444233-9dc334394ed3?auto=format&fit=crop&w=1200&q=85",
                "5 min read",
                284
            ),
            (
                "Restoring Fragmented Remnant Forests: Baseline Insights from Rwanda",
                "restoring-fragmented-remnant-forests-rwanda",
                "Conservation Ecology",
                "David Buyoya",
                "Evaluating forest edge degradation and multi-taxa inventories across Eastern and Western Provinces in collaboration with RFA.",
                """Across Rwanda's high-relief landscapes, remnant forest patches harbor irreplaceable biodiversity relics of the once continuous Albertine Rift forest belt. In our collaborative research between UR-CoEB and the Rwanda Forestry Authority (RFA), we conducted rigorous multi-taxa surveys to measure edge effects, canopy density, and invertebrate bio-indicators.

Our findings emphasize that isolated fragments—even those under 10 hectares—act as critical stepping stones for pollinators and predatory arthropods. Strategic buffer zones planted with indigenous tree species significantly attenuate edge degradation and protect microclimatic moisture regimes.""",
                "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=85",
                "4 min read",
                195
            ),
            (
                "Push-Pull Companion Cropping: Sustainable Agricultural Intensification",
                "push-pull-technology-east-africa",
                "Agro-Ecology",
                "David Buyoya",
                "Laboratory and field entomological evaluations of push-pull technology under the UPSCALE project in East Africa.",
                """Under the UPSCALE project, we evaluated companion cropping systems pairing maize with repellent Desmodium legumes ('push') and attractive trap border grasses like Brachiaria ('pull').

Beyond controlling the destructive cereal stemborer and invasive fall armyworm (Spodoptera frugiperda), push-pull fields foster higher abundances of predatory ground beetles (Carabidae) and parasitoid wasps compared to monoculture plots. This demonstrates how ecological pest regulation reduces reliance on synthetic chemical insecticides while enriching soil nitrogen.""",
                "https://images.unsplash.com/photo-1550974187-234b0a430638?auto=format&fit=crop&w=1200&q=85",
                "6 min read",
                310
            )
        ]
        for b in blogs_seed:
            c.execute("""
            INSERT INTO blogs (title, slug, category, author, summary, content, image_url, read_time, views)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, b)

    # Seed analytics if empty
    c.execute("SELECT COUNT(*) FROM analytics")
    if c.fetchone()[0] == 0:
        countries = [
            ("Rwanda", "Kigali", "Desktop"),
            ("Rwanda", "Huye", "Mobile"),
            ("United States", "New York", "Desktop"),
            ("Belgium", "Brussels", "Desktop"),
            ("Kenya", "Nairobi", "Mobile"),
            ("Rwanda", "Kigali", "Mobile"),
            ("Germany", "Berlin", "Desktop"),
            ("Rwanda", "Gisenyi", "Desktop")
        ]
        now = datetime.now()
        for i in range(28):
            dt = now - timedelta(days=(28 - i) * 0.25)
            country, city, device = countries[i % len(countries)]
            c.execute("""
            INSERT INTO analytics (type, target, ip, user_agent, device, country, city, referrer, timestamp)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                "pageview",
                "/",
                f"197.243.12.{10 + i}",
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
                device,
                country,
                city,
                "Direct / Search",
                dt.strftime("%Y-%m-%d %H:%M:%S")
            ))
        # Add clicks
        for i in range(12):
            dt = now - timedelta(hours=i*2)
            c.execute("""
            INSERT INTO analytics (type, target, ip, user_agent, device, country, city, referrer, timestamp)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                "click",
                "doi_click",
                f"197.243.12.{50 + i}",
                "Mozilla/5.0",
                "Desktop",
                "Rwanda",
                "Kigali",
                "Publications Section",
                dt.strftime("%Y-%m-%d %H:%M:%S")
            ))

    # Seed messages if empty
    c.execute("SELECT COUNT(*) FROM messages")
    if c.fetchone()[0] == 0:
        c.execute("""
        INSERT INTO messages (name, email, subject, message, is_read, created_at)
        VALUES (?, ?, ?, ?, ?, ?)
        """, (
            "Dr. Jean-Pierre Habimana",
            "j.habimana@rfa.gov.rw",
            "Remnant Forest Survey Phase II Collaboration",
            "Dear David, thank you for the excellent terrestrial arthropod data collected during the January inventory. We would like to schedule a coordination meeting for the upcoming quarterly assessment.",
            1,
            (datetime.now() - timedelta(days=2)).strftime("%Y-%m-%d %H:%M:%S")
        ))
        c.execute("""
        INSERT INTO messages (name, email, subject, message, is_read, created_at)
        VALUES (?, ?, ?, ?, ?, ?)
        """, (
            "Marie Claire Mukamana",
            "m.mukamana@arcos-network.org",
            "MuLaKiLa Project Seedling Survival Monitoring",
            "Hello David, we are preparing the quarterly report on native tree planting density. Could you share your field observations regarding the nursery seedlings?",
            0,
            (datetime.now() - timedelta(hours=5)).strftime("%Y-%m-%d %H:%M:%S")
        ))

    conn.commit()
    conn.close()

class DynamicPortfolioHandler(http.server.SimpleHTTPRequestHandler):
    def send_json(self, data, status=200):
        body = json.dumps(data, default=str).encode('utf-8')
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
        self.end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        query = urllib.parse.parse_qs(parsed.query)

        # API Routes
        if path == "/api/data":
            conn = get_db()
            c = conn.cursor()
            
            # Profile
            c.execute("SELECT key, value FROM profile")
            profile = {r["key"]: r["value"] for r in c.fetchall()}
            if "admin_password" in profile:
                del profile["admin_password"]

            # Blogs
            c.execute("SELECT * FROM blogs ORDER BY id DESC")
            blogs = [dict(r) for r in c.fetchall()]

            # Publications
            c.execute("SELECT * FROM publications ORDER BY year DESC, id DESC")
            publications = [dict(r) for r in c.fetchall()]

            # Projects
            c.execute("SELECT * FROM field_projects ORDER BY id DESC")
            projects = [dict(r) for r in c.fetchall()]

            conn.close()
            self.send_json({
                "profile": profile,
                "blogs": blogs,
                "publications": publications,
                "projects": projects
            })
            return

        elif path == "/api/blogs":
            conn = get_db()
            c = conn.cursor()
            c.execute("SELECT * FROM blogs ORDER BY id DESC")
            blogs = [dict(r) for r in c.fetchall()]
            conn.close()
            self.send_json(blogs)
            return

        elif path == "/api/publications":
            conn = get_db()
            c = conn.cursor()
            c.execute("SELECT * FROM publications ORDER BY year DESC, id DESC")
            pubs = [dict(r) for r in c.fetchall()]
            conn.close()
            self.send_json(pubs)
            return

        elif path == "/api/messages":
            conn = get_db()
            c = conn.cursor()
            c.execute("SELECT * FROM messages ORDER BY id DESC")
            msgs = [dict(r) for r in c.fetchall()]
            conn.close()
            self.send_json(msgs)
            return

        elif path == "/api/analytics":
            conn = get_db()
            c = conn.cursor()

            # Total views & clicks
            c.execute("SELECT COUNT(*) FROM analytics WHERE type='pageview'")
            total_views = c.fetchone()[0]

            c.execute("SELECT COUNT(DISTINCT ip) FROM analytics WHERE type='pageview'")
            unique_visitors = c.fetchone()[0]

            c.execute("SELECT COUNT(*) FROM analytics WHERE type='click'")
            total_clicks = c.fetchone()[0]

            # Recent visitors
            c.execute("SELECT * FROM analytics ORDER BY id DESC LIMIT 25")
            recent = [dict(r) for r in c.fetchall()]

            # Daily visits (last 7 days)
            c.execute("""
            SELECT strftime('%Y-%m-%d', timestamp) as day, COUNT(*) as count 
            FROM analytics 
            WHERE type='pageview' 
            GROUP BY day 
            ORDER BY day DESC LIMIT 7
            """)
            daily_rows = [dict(r) for r in c.fetchall()]
            daily_rows.reverse()

            # Countries
            c.execute("""
            SELECT country, COUNT(*) as count 
            FROM analytics 
            GROUP BY country 
            ORDER BY count DESC LIMIT 6
            """)
            country_rows = [dict(r) for r in c.fetchall()]

            # Devices
            c.execute("""
            SELECT device, COUNT(*) as count 
            FROM analytics 
            GROUP BY device 
            ORDER BY count DESC
            """)
            device_rows = [dict(r) for r in c.fetchall()]

            conn.close()
            self.send_json({
                "total_views": total_views,
                "unique_visitors": unique_visitors,
                "total_clicks": total_clicks,
                "daily_trend": daily_rows,
                "countries": country_rows,
                "devices": device_rows,
                "recent_visitors": recent
            })
            return

        # Default static file serving
        return super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        content_len = int(self.headers.get('Content-Length', 0))
        post_body = self.rfile.read(content_len).decode('utf-8')
        data = {}
        if post_body:
            try:
                data = json.loads(post_body)
            except Exception:
                data = urllib.parse.parse_qs(post_body)

        # Track visitor / clicks
        if path == "/api/track":
            client_ip = self.client_address[0]
            user_agent = self.headers.get('User-Agent', '')
            device = "Mobile" if any(k in user_agent.lower() for k in ["mobi", "android", "iphone"]) else "Desktop"
            t_type = data.get("type", "pageview")
            target = data.get("target", "/")
            country = data.get("country", "Rwanda")
            city = data.get("city", "Kigali")
            referrer = data.get("referrer", self.headers.get('Referer', 'Direct'))

            conn = get_db()
            c = conn.cursor()
            c.execute("""
            INSERT INTO analytics (type, target, ip, user_agent, device, country, city, referrer)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """, (t_type, target, client_ip, user_agent, device, country, city, referrer))
            conn.commit()
            conn.close()
            self.send_json({"status": "tracked"})
            return

        # Contact form submission
        elif path == "/api/contact":
            name = data.get("name", "")
            email = data.get("email", "")
            subject = data.get("subject", "")
            message = data.get("message", "")

            conn = get_db()
            c = conn.cursor()
            c.execute("""
            INSERT INTO messages (name, email, subject, message)
            VALUES (?, ?, ?, ?)
            """, (name, email, subject, message))
            conn.commit()
            conn.close()
            self.send_json({"status": "success", "message": "Message saved successfully"})
            return

        # Admin Auth
        elif path == "/api/login":
            password = data.get("password", "")
            conn = get_db()
            c = conn.cursor()
            c.execute("SELECT value FROM profile WHERE key='admin_password'")
            stored = c.fetchone()
            conn.close()

            if stored and stored[0] == password:
                self.send_json({"status": "success", "token": "admin-session-active"})
            else:
                self.send_json({"status": "error", "message": "Invalid password"}, status=401)
            return

        # Add / Edit Blog Post
        elif path == "/api/blogs":
            b_id = data.get("id")
            title = data.get("title", "Untitled Post")
            slug = data.get("slug", title.lower().replace(" ", "-"))
            category = data.get("category", "Biodiversity")
            author = data.get("author", "David Buyoya")
            summary = data.get("summary", "")
            content = data.get("content", "")
            image_url = data.get("image_url", "https://images.unsplash.com/photo-1598454444233-9dc334394ed3?auto=format&fit=crop&w=1200&q=85")
            read_time = data.get("read_time", "4 min read")
            status = data.get("status", "published")

            conn = get_db()
            c = conn.cursor()
            if b_id:
                c.execute("""
                UPDATE blogs SET title=?, slug=?, category=?, author=?, summary=?, content=?, image_url=?, read_time=?, status=?
                WHERE id=?
                """, (title, slug, category, author, summary, content, image_url, read_time, status, b_id))
            else:
                c.execute("""
                INSERT INTO blogs (title, slug, category, author, summary, content, image_url, read_time, status)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, (title, slug, category, author, summary, content, image_url, read_time, status))
            conn.commit()
            conn.close()
            self.send_json({"status": "success", "message": "Blog post saved!"})
            return

        # Add / Edit Publication
        elif path == "/api/publications":
            p_id = data.get("id")
            title = data.get("title", "")
            journal = data.get("journal", "")
            year = data.get("year", "2026")
            authors = data.get("authors", "David Buyoya")
            doi = data.get("doi", "")
            abstract = data.get("abstract", "")
            sponsor = data.get("sponsor", "")
            tag = data.get("tag", "Peer-Reviewed Article")
            pdf_url = data.get("pdf_url", doi)

            conn = get_db()
            c = conn.cursor()
            if p_id:
                c.execute("""
                UPDATE publications SET title=?, journal=?, year=?, authors=?, doi=?, abstract=?, sponsor=?, tag=?, pdf_url=?
                WHERE id=?
                """, (title, journal, year, authors, doi, abstract, sponsor, tag, pdf_url, p_id))
            else:
                c.execute("""
                INSERT INTO publications (title, journal, year, authors, doi, abstract, sponsor, tag, pdf_url)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, (title, journal, year, authors, doi, abstract, sponsor, tag, pdf_url))
            conn.commit()
            conn.close()
            self.send_json({"status": "success", "message": "Publication saved!"})
            return

        # Update Profile
        elif path == "/api/profile":
            conn = get_db()
            c = conn.cursor()
            for k, v in data.items():
                c.execute("INSERT OR REPLACE INTO profile (key, value) VALUES (?, ?)", (k, str(v)))
            conn.commit()
            conn.close()
            self.send_json({"status": "success", "message": "Profile updated successfully"})
            return

        # Unknown endpoint
        self.send_json({"error": "Endpoint not found"}, status=404)

    def do_DELETE(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        parts = path.strip("/").split("/")

        if len(parts) == 3 and parts[0] == "api":
            res_type = parts[1]
            res_id = parts[2]
            conn = get_db()
            c = conn.cursor()

            if res_type == "blogs":
                c.execute("DELETE FROM blogs WHERE id=?", (res_id,))
            elif res_type == "publications":
                c.execute("DELETE FROM publications WHERE id=?", (res_id,))
            elif res_type == "messages":
                c.execute("DELETE FROM messages WHERE id=?", (res_id,))
            
            conn.commit()
            conn.close()
            self.send_json({"status": "deleted", "id": res_id})
            return

        self.send_json({"error": "Delete route not found"}, status=404)

def run():
    init_db()
    os.chdir(os.path.dirname(__file__))
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("", PORT), DynamicPortfolioHandler) as httpd:
        print(f"======================================================")
        print(f"David Buyoya Dynamic Portfolio & Admin CMS running at:")
        print(f"-> Local Website:    http://localhost:{PORT}")
        print(f"-> Admin Portal:     http://localhost:{PORT}/admin.html")
        print(f"Default admin password: admin")
        print(f"======================================================")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down server.")

if __name__ == "__main__":
    run()
