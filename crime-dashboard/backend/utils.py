from config import SAFETY_NOTES

# Map crime types to numeric severity for heatmap intensity
CRIME_SEVERITY = {
    "Robbery": 3,
    "Assault": 2,
    "Burglary": 1,
    "Drug Possession": 1.5,
    "Fraud": 1
}

# Map crime types to colors for markers or heatmap
CRIME_COLOR = {
    "Robbery": "red",
    "Assault": "orange",
    "Burglary": "yellow",
    "Drug Possession": "blue",
    "Fraud": "purple"
}

def get_severity(crime_type):
    """
    Returns the numeric severity of a crime type for heatmap intensity.
    Defaults to 1 if unknown.
    """
    return CRIME_SEVERITY.get(crime_type, 1)

def get_color(crime_type):
    """
    Returns the color associated with a crime type.
    Defaults to green if unknown.
    """
    return CRIME_COLOR.get(crime_type, "green")

def get_safety_note(crime_type):
    """
    Returns the safety note for a crime type.
    Defaults to a generic note if unknown.
    """
    return SAFETY_NOTES.get(crime_type, "Be aware of your surroundings")

def format_crime_record(row):
    """
    Converts a database row into a dictionary for frontend consumption.
    Expects row = (id, zone, crime_type, regd_datetime, month, year, latitude, longitude, detcd)
    """
    return {
        "id": row[0],
        "zone": row[1],
        "crime_type": row[2],
        "regd_datetime": str(row[3]),
        "month": row[4],
        "year": row[5],
        "latitude": float(row[6]),
        "longitude": float(row[7]),
        "detcd": row[8],
        "safety_note": get_safety_note(row[2]),
        "severity": get_severity(row[2]),
        "color": get_color(row[2])
    }
