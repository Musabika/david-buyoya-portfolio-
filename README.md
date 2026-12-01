# David Buyoya - Dynamic Portfolio & Graphical Admin Dashboard

A dynamic research portfolio and content management system for **David Buyoya** (Research Fellow at UR-CoEB, University of Rwanda), built to match the aesthetic, layout, and architecture of [Alfred Daniel](https://www.alfreddaniel.com/).

---

## 🚀 Quick Start

### 1. Launch the Server
Double-click `run.bat` or run in terminal/PowerShell:
```bash
python server.py
```
> **Zero External Dependencies**: Built entirely using Python's standard library (`http.server`, `sqlite3`, `json`, `urllib`). No `pip install` required!

### 2. Access the Application
- **Main Portfolio**: [http://localhost:8000](http://localhost:8000)
- **Admin Dashboard**: [http://localhost:8000/admin.html](http://localhost:8000/admin.html)
- **Default Admin Password**: `admin` *(can be updated anytime via Admin Settings)*

---

## 🌟 Key Features

### 1. Graphical Admin Dashboard (`admin.html`)
- **📊 Real-time Analytics & Click Tracking**:
  - Total Pageviews, Unique Visitors, Clicks, and Unread Messages metrics.
  - Interactive SVG 7-day traffic chart with dynamic visitor curves.
  - Geographic visitor distribution bars (Rwanda, Kenya, Belgium, United States, Germany, etc.).
  - Device distribution (Desktop vs Mobile).
  - Live visitor telemetry activity table logging IP, country, city, user device, clicked target, referrer, and timestamps.
- **✍️ Blog Post Management (CMS)**:
  - Create, edit, and delete research blogs and fieldwork field notes.
  - Set title, slug, category, summary, featured image URL, read time, and full formatted content.
  - Search and filter articles in real-time.
- **📚 Publication Manager**:
  - Add and manage peer-reviewed papers, book chapters, and technical reports.
  - Enter publication title, authors, journal, volume, issue, pages, year, citation count, and DOI links (e.g. Mukura Forest assessment `10.4314/rjeste.v7i2.7`).
- **📬 Inquiries & Messages Inbox**:
  - Real-time inbox receiving messages submitted through the website's contact form.
  - Mark messages as read/unread or reply directly via email client trigger.
- **⚙️ Profile & Database Control**:
  - Live profile information editor (name, title, institution, bio, contact email, phone, location, admin password).
  - One-click JSON database backup exporter for safe offline backups.

### 2. Dynamic Frontend Portfolio (`index.html`)
- **Modern Responsive Design**: Custom dark-navy & forest-emerald aesthetic (`#0a1628`, `#145a32`, `#c98b2c`) tailored for biodiversity and ecological sciences.
- **Automatic REST API Synchronization**: Frontend dynamically hydrates blogs and publications directly from `/api/data`, with static fallbacks if offline.
- **Interactive Blog Reader Modal**: Full in-page modal reader for long-form research articles.
- **CV Data & Academic Transcripts**: Includes comprehensive MSc and BSc coursework breakdowns from the University of Rwanda in an interactive modal.
- **Live Background Telemetry**: Tracks page views, external link clicks, DOI interactions, and navigation button clicks into SQLite.
- **Integrated Contact Form**: Direct submissions saved into the backend database.
- **Floating Admin Launcher**: Quick access button to launch into the dashboard.

---

## 📂 Project Structure

```
david-buyoya/
├── server.py              # Standalone Python REST API and static HTTP server
├── database.sqlite        # SQLite database containing profile, blogs, publications, analytics, messages
├── index.html             # Dynamic frontend portfolio matching Alfred Daniel's architecture
├── admin.html             # Graphical Admin Dashboard with telemetry, CMS, and inbox
├── run.bat                # One-click Windows launch script
├── PORTFOLIO.md           # Full markdown CV portfolio documentation
├── test_api.py            # Automated backend API and database verification test
├── css/
│   └── style.css          # Full responsive styling and animations
└── js/
    └── main.js            # Frontend interactivity, carousel, modals, and telemetry logger
```

---

## 🔒 Security Note
Ensure you change the default password (`admin`) in the **Admin Settings** tab before exposing this service to a public network.
