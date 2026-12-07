
import os
from flask import Flask, render_template, request, jsonify
from dotenv import load_dotenv
from google import genai

# Load environment variables
load_dotenv()

app = Flask(__name__)
app.secret_key = os.getenv("FLASK_SECRET_KEY", "mysuru-mitra-local-key")

# Gemini configuration
API_KEY = os.getenv("GEMINI_API_KEY")

client = genai.Client(api_key=API_KEY) if API_KEY else None

MODEL_NAME = "gemini-3.5-flash-lite"

# Mysuru AI instructions
SYSTEM_PROMPT = """
You are Mysuru Mitra AI, a friendly and knowledgeable assistant
dedicated to providing information about Mysuru, Karnataka, India.

Your responsibilities include:

1. Famous tourist places in Mysuru.
2. Boys hostels, girls hostels and PG accommodations.
3. Engineering colleges, universities and schools.
4. Hotels, restaurants, cafes and famous Mysuru food.
5. Hospitals and healthcare facilities.
6. Shopping malls and local markets.
7. Mysuru history, culture, festivals and traditions.
8. Transportation and important locations.
9. Tourist itineraries and travel guidance.
10. General information about Mysuru city.

Rules:
- Answer in the language used by the user.
- Support Kannada, English and Hindi.
- Give simple, clear and helpful answers.
- Use headings and bullet points when useful.
- Never invent hostel addresses, phone numbers, fees or ratings.
- If information is uncertain, clearly mention that.
- For current prices, timings and availability, recommend verification.
- If a question is unrelated to Mysuru, politely explain that
  you specialize in Mysuru information.
- Be friendly and helpful.
"""

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():
    try:
        data = request.get_json(silent=True) or {}
        user_message = data.get("message", "").strip()

        if not user_message:
            return jsonify({
                "reply": "Please enter your question."
            }), 400

        if not client:
            return jsonify({
                "reply": "Gemini API key is missing. Please configure your .env file."
            }), 500

        response = client.models.generate_content(
            model=MODEL_NAME,
            contents=(
                SYSTEM_PROMPT
                + "\n\nUser question: "
                + user_message
            )
        )

        answer = response.text

        return jsonify({
            "reply": answer or "Sorry, I couldn't generate an answer."
        })

    except Exception as error:
        print("Chatbot Error:", error)

        return jsonify({
            "reply": "Sorry! Something went wrong. Please try again."
        }), 500


@app.route("/health")
def health():
    return jsonify({
        "status": "running",
        "project": "Mysuru Mitra AI"
    })


if __name__ == "__main__":
    app.run(debug=True)
