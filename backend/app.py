'''
This file will be for the Flask server to handle all the routing for the register,
login, get vault, and save vault. The Flask server will only handle ciphertext, salts, and hashed
auth values. It will never see a master password, an encryption key, or any plaintext vault data
'''

from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.get("/root")
def health():
    return jsonify(status="healthy")

if __name__ == "__main__":
    app.run(debug=True)