'''
Stores Users and Vault entries here until DynamoDB is implemented
'''

_users = {}
_vaults = {}

# adds a user into the users dictonary
def create_user(email, salt, auth_hash) :
    if email not in _users:
        _users[email] = {"salt": salt, "auth_hash": auth_hash}
        print("User created")
        return True
    else:
        print("Email already used, user creation failed")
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