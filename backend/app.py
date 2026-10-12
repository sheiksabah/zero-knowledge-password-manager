'''
This file will be for the Flask server to handle all the routing for the register,
login, get vault, and save vault. The Flask server will only handle ciphertext, salts, and hashed
auth values. It will never see a master password, an encryption key, or any plaintext vault data
'''

from flask import Flask, jsonify, request
from flask_cors import CORS
from storage import *
import json
from validate_email import validate_email
from werkzeug.security import generate_password_hash, check_password_hash




app = Flask(__name__)
CORS(app)

@app.get("/root")
def health():
    return jsonify(status="healthy")

@app.route("/api/register", methods = ["POST"]) 
def register() :
    data = request.get_json(silent=True)

    if isinstance(data, dict) != True:
        return jsonify({"error": "Invalid JSON"}), 400
    
    email = data.get("email")
    salt = data.get("salt")
    auth_key = data.get("auth_key")

    if isinstance(email, str) != True or isinstance(salt, str) != True or isinstance(auth_key, str) != True :
         return jsonify({"error": "Invalid input type"}), 400

    if len(salt) != 24 or len(auth_key) != 44 :
         return jsonify({"error": "Invalid salt or auth_key size"}), 400
    
    if len(email) > 254 :
            return jsonify({"error": "Email value to large"}), 400

    email = email.strip().lower()

    is_valid = validate_email(email)

    if not is_valid :
        return jsonify({"error": "Email is invalid"}), 400

    hashed_auth_key = generate_password_hash(auth_key)

    result = create_user(email, salt, hashed_auth_key)

    if result :
        return jsonify({"success" : "Registration completed successfully"}), 201
    else :
        return jsonify({"error" : "Email already used, user creation failed"}), 400


@app.route('/api/salt', methods = ["POST"])
def salt() :
    data = request.get_json(silent=True)
    if isinstance(data, dict) != True:
            return jsonify({"error": "Invalid JSON"}), 400
    email = data.get("email")

    if isinstance(email, str) != True :
         return jsonify({"error": "Invalid input type"}), 400
    
    if len(email) > 254 :
                return jsonify({"error": "Email value to large"}), 400
    
    email = email.strip().lower()
    
    is_valid = validate_email(email)
    if not is_valid :
            return jsonify({"error": "Email is invalid"}), 400

    user = get_user(email)
    if user is None :
          return jsonify({"error" : "No user found"}), 404

    return jsonify(salt = user["salt"]), 200

@app.route('/api/login', methods = ["POST"])
def login() :
    data = request.get_json(silent=True)

    if isinstance(data, dict) != True:
            return jsonify({"error": "Invalid JSON"}), 400
        
    email = data.get("email")
    auth_key = data.get("auth_key")
    
    if isinstance(email, str) != True or isinstance(auth_key, str) != True :
         return jsonify({"error": "Invalid input type"}), 400
    
    if len(auth_key) != 44 :
             return jsonify({"error": "Invalid auth_key size"}), 400
        
    if len(email) > 254 :
                return jsonify({"error": "Email value to large"}), 400
    
    email = email.strip().lower()
    
    is_valid = validate_email(email)
    if not is_valid :
        return jsonify({"error": "Email is invalid"}), 400

    user = get_user(email) 
    if user is None :
         return jsonify({"error": "Invalid email or password"}), 401

    if check_password_hash(user["auth_hash"], auth_key) :
        token = create_session(email)
        return jsonify(token = token), 200
    else :
        return jsonify({"error": "Invalid email or password"}), 401
          
          
    



     
if __name__ == "__main__":
    app.run(debug=True)