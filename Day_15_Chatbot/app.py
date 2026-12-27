from flask import Flask, request, jsonify, render_template
from gemini_chat import chat_with_gemini

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/api/chat', methods=['POST'])
def chat():
    try:
        data = request.get_json(silent=True) or {}
        user_message = data.get("message")
        model = data.get("model", "gemini-1.5-flash")

        if not isinstance(user_message, str) or not user_message.strip():
            return jsonify({"response": "Please send a message"}), 400
        if len(user_message) > 10_000:
            return jsonify({"response": "Message is too long"}), 413
        if model not in {"gemini-1.5-flash", "gemini-1.5-pro"}:
            return jsonify({"response": "Unsupported model"}), 400

        response = chat_with_gemini(user_message, model=model)
        return jsonify({"response": response})

    except Exception:
        app.logger.exception("Chat request failed")
        return jsonify({"response": "The chat service is temporarily unavailable"}), 500

if __name__ == '__main__':
    app.run(debug=False)
