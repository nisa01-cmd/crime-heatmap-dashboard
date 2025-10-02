import csv
import psycopg2
from config import DB_PARAMS, SAFETY_NOTES
from utils import get_severity, get_color

# Windows path to your CSV file (raw string to handle backslashes)
CSV_FILE = r"C:\Users\Nisarga\OneDrive\Desktop\crime-dashboard\data\crimes.csv"

def import_csv():
    # Connect to PostgreSQL
    conn = psycopg2.connect(**DB_PARAMS)
    cur = conn.cursor()

    # Open CSV file
    with open(CSV_FILE, newline='', encoding='utf-8') as csvfile:
        reader = csv.DictReader(csvfile)
        for row in reader:
            zone = row['Zone']
            crime_type = row['Crime_Type']
            regd_datetime = row['Regd_DateTime']
            month = row['Month']
            year = int(row['Year'])
            latitude = float(row['Latitude'])
            longitude = float(row['Longitude'])
            detcd = row['Detcd']

            # Check if this record already exists (based on regd_datetime + zone + crime_type)
            cur.execute("""
                SELECT id FROM crimes 
                WHERE regd_datetime = %s AND zone = %s AND crime_type = %s
            """, (regd_datetime, zone, crime_type))
            exists = cur.fetchone()
            if exists:
                continue  # Skip duplicate

            # Optional: Fetch severity/color/safety_note if needed
            severity = get_severity(crime_type)
            color = get_color(crime_type)
            safety_note = SAFETY_NOTES.get(crime_type, "Be aware of your surroundings")

            # Insert into database
            cur.execute("""
                INSERT INTO crimes 
                (zone, crime_type, regd_datetime, month, year, latitude, longitude, detcd)
                VALUES (%s,%s,%s,%s,%s,%s,%s,%s)
            """, (zone, crime_type, regd_datetime, month, year, latitude, longitude, detcd))

    # Commit and close connection
    conn.commit()
    cur.close()
    conn.close()
    print("CSV imported successfully! (duplicates skipped)")

if __name__ == "__main__":
    import_csv()
