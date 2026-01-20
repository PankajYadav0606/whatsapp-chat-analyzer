from flask import Flask, request, jsonify
from flask_cors import CORS
from parser import analyze_chat

app = Flask(__name__)
CORS(app)

@app.route("/analyze", methods=["POST"])
def analyze():
    file = request.files["file"]
    text = file.read().decode("utf-8")

    result = analyze_chat(text)
    return jsonify(result)

if __name__ == "__main__":
    app.run(debug=True)
