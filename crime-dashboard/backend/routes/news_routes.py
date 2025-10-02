from flask import Blueprint, jsonify

news_bp = Blueprint('news_bp', __name__)

@news_bp.route("/news")
def news():
    # For starter, we use static sample data
    news_list = [
        {"title": "Robbery reported in Wagle", "datetime": "2024-07-20 12:00"},
        {"title": "Assault in Bhiwandi", "datetime": "2024-07-21 18:30"}
    ]
    return jsonify(news_list)
