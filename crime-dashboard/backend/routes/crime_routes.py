from flask import Blueprint, request, jsonify
import psycopg2
from config import DB_PARAMS, SAFETY_NOTES
from utils import format_crime_record

crime_bp = Blueprint('crime_bp', __name__)

def get_connection():
    return psycopg2.connect(**DB_PARAMS)

@crime_bp.route("/data")
def get_crimes():
    crime_type = request.args.get('type')
    zone = request.args.get('zone')
    start = request.args.get('start')  # 'YYYY-MM-DD'
    end = request.args.get('end')      # 'YYYY-MM-DD'

    query = "SELECT * FROM crimes WHERE TRUE"
    params = []
    if crime_type:
        query += " AND crime_type = %s"
        params.append(crime_type)
    if zone:
        query += " AND zone = %s"
        params.append(zone)
    
    if start:
        query += " AND regd_datetime >= %s"
        params.append(start)
    if end:
        query += " AND regd_datetime <= %s"
        params.append(end)

    # Database query
    conn = get_connection()
    cur = conn.cursor()
    cur.execute(query, tuple(params))
    rows = cur.fetchall()
    cur.close()
    conn.close()
    
    # Format response
    crimes = []
    for row in rows:
        crimes.append({
            "id": row[0],
            "zone": row[1],
            "crime_type": row[2],
            "regd_datetime": str(row[3]),
            "latitude": float(row[6]),
            "longitude": float(row[7]),
            "detcd": row[8],
            "safety_note": SAFETY_NOTES.get(row[2], "Be alert")
        })
    
    return jsonify(crimes)


@crime_bp.route("/zone-stats/<zone>")
def zone_stats(zone):
    conn = get_connection(); cur = conn.cursor()
    cur.execute("SELECT crime_type, COUNT(*) FROM crimes WHERE zone=%s GROUP BY crime_type", (zone,))
    rows = cur.fetchall(); cur.close(); conn.close()
    stats = {row[0]: row[1] for row in rows}
    return jsonify(stats)

