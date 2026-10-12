'''
Stores Users and Vault entries here until DynamoDB is implemented
'''
import secrets
import time
_users = {}
_vaults = {}
_session = {}

SESSION_TIMEOUT = 3600

# adds a user into the users dictonary
def create_user(email, salt, auth_hash) :
    if email not in _users:
        _users[email] = {"salt": salt, "auth_hash": auth_hash}
        return True
    else:
        return False 
    
# finds the user from the dictionary
def get_user(email) :
    return _users.get(email)

# saves the vault contents 
def save_vault(email, iv, ciphertext) :
    _vaults[email] = {"iv": iv, "ciphertext": ciphertext}

# returns the vault for a specific user
def get_vault(email) :
    return _vaults.get(email)

# creates a user session and returns a session_token
def create_session(email) :
    session_token = secrets.token_urlsafe(32)
    session_started = time.monotonic()
    _session[session_token] = {"email" : email, "time_created" : session_started}

    return session_token

# returns the email for a valid session or none for an invalid session)
def get_session(token) :
    session = _session.get(token)

    if session is None :
        return None

    elapsed_time = time.monotonic() - session["time_created"]

    if elapsed_time >= SESSION_TIMEOUT :
        delete_session(token)
        return None

    return session["email"]

# deletes a session from memory 
def delete_session(token) :
    session =  _session.pop(token, None)
    if session is not None :
        return True
    else :
        return False