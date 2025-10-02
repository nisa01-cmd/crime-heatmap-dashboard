📊 Crime Heatmap Dashboard

An interactive web application that visualizes crime data on a map using heatmaps and markers, helping users analyze crime hotspots, filter by type/zone, and access safety insights.

🚀 Features

✅ Dynamic Crime Filtering – filter by crime type & zone (real-time updates).
✅ Interactive Heatmap – hotspots with intensity based on severity.
✅ Clickable Markers – details popup with crime info & zone stats.
✅ Dynamic Sidebar – live list of filtered crimes with zoom-to-location.
✅ Real-time Statistics – total crimes, last updated time, auto-refresh every 30s.
✅ User Geolocation – locate me feature to center map on user.
✅ Crime News Feed – recent crime-related news/updates.
✅ Safety Notes – predefined notes per crime type for user awareness.

🛠️ Tech Stack

Frontend

React.js (UI framework)

Leaflet.js + React-Leaflet (maps & markers)

Leaflet-heat (heatmap visualization)

CSS3 / Flexbox (responsive UI)

Backend

Flask (Python web framework)

Flask-CORS (API access for React frontend)

Database

PostgreSQL (stores crime data)

psycopg2 (Python → PostgreSQL connector)

Other

CSV Import (data_import.py) for loading initial dataset

REST APIs for data access (/data, /crime-types, /zones, /news, etc.)

📂 Project Structure
crime-dashboard/
│── backend/
│   ├── app.py
│   ├── config.py
│   ├── utils.py
│   ├── data_import.py
│   ├── requirements.txt
│   └── ...
│
│── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── MapView.js
│   │   │   ├── Sidebar.js
│   │   │   ├── Filters.js
│   │   │   ├── NewsFeed.js
│   │   │   └── ...
│   │   ├── utils/
│   │   │   ├── crimeApi.js
│   │   │   ├── newsApi.js
│   │   │   └── heatmapUtils.js
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── ...
│
├── data/
│   └── crimes.csv
│── README.md
└── .gitignore

⚙️ Setup & Installation
1. Backend (Flask + PostgreSQL)
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
pip install -r requirements.txt
python data_import.py   # Import CSV into DB
python app.py           # Start Flask server


Runs on → http://127.0.0.1:5000

2. Frontend (React)
cd frontend
npm install
npm start


Runs on → http://localhost:3000

🔗 API Endpoints

/data?type=&zone= → Get crimes filtered by type/zone

/crime-types → Get unique crime types

/zones → Get unique zones

/crime/<id> → Get specific crime details

/zone-stats/<zone> → Get aggregated stats for a zone

/news → Get crime news feed

📊 Example Dataset
Zone,Crime_Type,Regd_DateTime,Month,Year,Latitude,Longitude,Detcd
Wagle,Robbery,2024-01-26 09:45:00,January,2024,19.234231,73.014244,Yes
Ulhasnagar,Burglary,2024-02-10 20:17:00,February,2024,19.215801,73.153082,Yes
Kalwa,Burglary,2024-07-07 05:04:00,July,2024,19.21813,73.012258,Yes
Kalyan,Assault,2024-03-06 06:58:00,March,2024,19.240292,73.126164,Yes

🎯 Future Enhancements

📱 Mobile responsiveness

📅 Date range filtering for crimes

📤 Export filtered data as CSV

🌐 Integration with live crime news API

🔒 User authentication for custom dashboards

👨‍💻 Author

Nisarga Gondane
📍 Ulhasnagar, India
