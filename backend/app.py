from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.get("/root")
def health():
    return jsonify(status="healthy")

if __name__ == "__main__":
    app.run(debug=True)