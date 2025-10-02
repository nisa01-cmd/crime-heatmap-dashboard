from flask import Blueprint, jsonify
import psycopg2
from config import DB_PARAMS

filter_bp = Blueprint('filter_bp', __name__)

def get_connection():
    return psycopg2.connect(**DB_PARAMS)

@filter_bp.route("/crime-types")
def crime_types():
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("SELECT DISTINCT crime_type FROM crimes")
    types = [row[0] for row in cur.fetchall()]
    cur.close(); conn.close()
    return jsonify(types)

@filter_bp.route("/zones")
def zones():
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("SELECT DISTINCT zone FROM crimes")
    zones = [row[0] for row in cur.fetchall()]
    cur.close(); conn.close()
    return jsonify(zones)
