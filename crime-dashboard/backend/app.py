from flask import Flask
from flask_cors import CORS
from routes.crime_routes import crime_bp
from routes.filter_routes import filter_bp
from routes.news_routes import news_bp

app = Flask(__name__)
CORS(app)

# Register Blueprints
app.register_blueprint(crime_bp)
app.register_blueprint(filter_bp)
app.register_blueprint(news_bp)

if __name__ == "__main__":
    app.run(debug=True)
