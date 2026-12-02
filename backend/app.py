'''
This file will be for the Flask server to handle all the routing for the register,
login, get vault, and save vault. The Flask server will only handle ciphertext, salts, and hashed
auth values. It will never see a master password, an encryption key, or any plaintext vault data
'''

from flask import Flask, jsonify, request
from flask_cors import CORS
from storage import create_user, get_user, create_session, get_session, save_vault, get_vault, delete_session
import json
from validate_email import validate_email
from werkzeug.security import generate_password_hash, check_password_hash


app = Flask(__name__)
CORS(app)
app.config["MAX_CONTENT_LENGTH"] = 300_000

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
          
def get_current_user() :
      auth_header = request.headers.get('Authorization')
      if auth_header is None :
        return None
      
      auth_lst = auth_header.split()
      
      if len(auth_lst) != 2 :
        return None
        
      if auth_lst[0] != 'Bearer' :
        return None

      token = auth_lst[1]

      return get_session(token)

@app.route('/api/vault', methods = ["POST"]) 
def save_vault_route() :
    email = get_current_user()
    if email is None :
        return jsonify({"error" : "No current user"}), 401

    data = request.get_json(silent=True)
    if isinstance(data, dict) != True:
        return jsonify({"error": "Invalid JSON"}), 400
    ciphertext = data.get("ciphertext")
    iv = data.get("iv")
    if isinstance(ciphertext, str) != True or isinstance(iv, str) != True :
        return jsonify({"error": "Invalid input type"}), 400
    if len(ciphertext) > 250_000  or len(iv) != 16 :
        return jsonify({"error": "Invalid data sizing"}), 400

    save_vault(email, iv, ciphertext)

    return jsonify({"success" : "Vault saved successfully"}), 200

@app.route('/api/vault', methods = ["GET"]) 
def get_vault_route() :
    email = get_current_user()
    if email is None :
        return jsonify({"error" : "No current user"}), 401
    
    vault = get_vault(email)
    if vault is None :
        return jsonify(empty=True), 200

    return jsonify(iv = vault["iv"], ciphertext = vault["ciphertext"])

def get_bearer_token() :
    auth_header = request.headers.get('Authorization')
    if auth_header is None :
        return None
        
    auth_lst = auth_header.split()
    
    if len(auth_lst) != 2 :
        return None
    
    if auth_lst[0] != 'Bearer' :
        return None
        
    token = auth_lst[1]
    return token


@app.route('/api/logout', methods = ["POST"]) 
def logout() :
    token = get_bearer_token()

    if token is None :
        return jsonify({"error" : "No current user"}), 401

    delete_session(token)

    return jsonify({"success" : "Logged out"}), 200

     
if __name__ == "__main__":
    app.run(debug=False)