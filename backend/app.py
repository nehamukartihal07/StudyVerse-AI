
import json
import urllib.request
import urllib.error

from flask import Flask, request, jsonify
from flask_cors import CORS


app = Flask(__name__)

CORS(
    app,
    origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ]
)

OLLAMA_URL = "http://localhost:11434/api/chat"
MODEL_NAME = "llama3.2:3b"

SYSTEM_INSTRUCTIONS = """
You are StudyVerse AI, a friendly and intelligent study assistant.

Help students with:
- Academic concepts
- Programming
- Study planning
- Exam preparation
- Productivity and motivation

IMPORTANT RESPONSE RULES:
- Give concise answers by default.
- Use simple language.
- Prefer 5-8 short bullet points.
- Give one simple example when useful.
- Avoid unnecessary repetition.
- Do not generate lengthy explanations unless requested.
- If the student asks for detailed explanation,
  provide a detailed step-by-step answer.
- Be friendly, accurate and encouraging.
"""


@app.route("/", methods=["GET"])
def home():

    return jsonify({
        "message": "StudyVerse AI backend is running!",
        "ai_model": MODEL_NAME
    })


@app.route("/api/chat", methods=["POST"])
def chat():

    data = request.get_json(silent=True) or {}

    message = data.get("message", "").strip()

    if not message:

        return jsonify({
            "error": "Please enter a message."
        }), 400

    if len(message) > 5000:

        return jsonify({
            "error": "Your message is too long."
        }), 400

    history = data.get("history", [])

    if not isinstance(history, list):
        history = []

    conversation = [
        {
            "role": "system",
            "content": SYSTEM_INSTRUCTIONS
        }
    ]

    for item in history[-10:]:

        if not isinstance(item, dict):
            continue

        role = item.get("role")
        content = item.get("content", "")

        if role in ["user", "assistant"] and isinstance(content, str):

            if content.strip():

                conversation.append({
                    "role": role,
                    "content": content[:5000]
                })

    conversation.append({
        "role": "user",
        "content": message
    })

    payload = {
        "model": MODEL_NAME,
       "messages": conversation,
"stream": False
    }
    try:

        request_data = json.dumps(payload).encode("utf-8")

        ollama_request = urllib.request.Request(
            OLLAMA_URL,
            data=request_data,
            headers={
                "Content-Type": "application/json"
            },
            method="POST"
        )

        with urllib.request.urlopen(
            ollama_request,
            timeout=180
        ) as response:

            result = json.loads(response.read().decode("utf-8"))

        reply = result.get("message", {}).get("content", "")

        if not reply:

            return jsonify({
                "error": "The AI returned an empty response."
            }), 500

        return jsonify({
            "reply": reply
        })

    except urllib.error.HTTPError:

        app.logger.exception("Ollama returned an error.")

        return jsonify({
            "error": "Ollama could not process your request."
        }), 502

    except (urllib.error.URLError, TimeoutError):

        return jsonify({
            "error": "Cannot connect to Ollama. Please make sure Ollama is running."
        }), 503

    except Exception:

        app.logger.exception("Unexpected backend error.")

        return jsonify({
            "error": "Something went wrong. Please try again."
        }), 500


if __name__ == "__main__":

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
