
import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from pypdf import PdfReader
import google.generativeai as genai

# Load environment variables
load_dotenv()

# Configure Gemini
API_KEY = os.getenv("GEMINI_API_KEY")

if API_KEY:
    genai.configure(api_key=API_KEY)

app = Flask(__name__)
CORS(app)

app.config["MAX_CONTENT_LENGTH"] = 15 * 1024 * 1024


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "NoteNest AI Backend is running!",
        "status": "success"
    })


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "healthy",
        "gemini_configured": bool(API_KEY)
    })


@app.route("/api/analyze", methods=["POST"])
def analyze_pdf():

    if not API_KEY:
        return jsonify({
            "error": "Gemini API key is not configured."
        }), 500

    if "file" not in request.files:
        return jsonify({
            "error": "Please upload a PDF file."
        }), 400

    file = request.files["file"]

    if not file.filename.lower().endswith(".pdf"):
        return jsonify({
            "error": "Only PDF files are supported."
        }), 400

    try:
        pdf = PdfReader(file)

        extracted_text = ""

        for page in pdf.pages:
            extracted_text += page.extract_text() or ""

        if not extracted_text.strip():
            return jsonify({
                "error": "No readable text found in the PDF."
            }), 400

        prompt = request.form.get(
            "prompt",
            "Summarize these notes into clear, organized study notes. "
            "Include important concepts, definitions and key points."
        )

        model = genai.GenerativeModel("gemini-2.0-flash")

        response = model.generate_content(
            f"""
            You are NoteNest AI, an intelligent study assistant.

            User request:
            {prompt}

            PDF content:
            {extracted_text[:50000]}
            """
        )

        return jsonify({
            "success": True,
            "filename": file.filename,
            "summary": response.text
        })

    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500


@app.errorhandler(413)
def file_too_large(error):
    return jsonify({
        "error": "PDF file is too large. Maximum size is 15 MB."
    }), 413


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.getenv("PORT", 5000)),
        debug=False
    )
