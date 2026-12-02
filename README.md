# Secure Cloud Vault

## 1. Project Overview

Secure Cloud Vault is a password manager developed for CPSC 454. Users can create an account, save and organize credentials, generate passwords, and review password strength.

The main goal is to store credentials in the cloud without sending plaintext passwords or the vault encryption key to the server. The project uses React for the interface, Flask for the API, DynamoDB for storage, and the Web Crypto API for encryption in the browser.

## 2. Project Features

### User Authentication

- Account registration using an email address and master password.
- Master password confirmation during registration.
- Client-side cryptographic key derivation.
- Server-side authentication verification.
- Secure session token generation.
- One-hour session expiration.
- Server-side session deletion during logout.
- Automatic return to the login screen when an expired session is detected.

### Password Management

- Add new password entries.
- Edit existing credentials.
- Delete saved credentials.
- Search by website name, username, or URL.
- Mark and remove entries as favorites.
- View saved favorites separately.
- Show or hide saved passwords.
- Store optional website URLs.
- View total saved credentials.

### Password Generator

- Cryptographically secure random password generation.
- Adjustable password length from 12 to 64 characters.
- Default password length of 20 characters.
- Uppercase and lowercase letters.
- Numbers and special characters.
- Random character shuffling.
- Automatic insertion of generated passwords into the password form.

### Security Overview

- Real-time password-strength indicator.
- Total saved password count.
- Strong password count.
- Identification of passwords requiring attention.
- Visual password health progress indicator.
- Password improvement recommendations.

### Cloud Storage

- Persistent storage using Amazon DynamoDB.
- Encrypted password vault storage.
- User account storage.
- Session record storage.
- Duplicate account prevention.
- Persistent data across backend restarts.
- User-specific vault retrieval.

## 3. Technologies Used

| Technology      | Purpose                                         |
| --------------- | ----------------------------------------------- |
| React           | Frontend user interface                         |
| JavaScript      | Client-side application logic                   |
| HTML            | Web application structure                       |
| CSS             | Application styling                             |
| Vite            | Frontend development server and build tool      |
| Python          | Backend application logic                       |
| Flask           | REST API and server-side processing             |
| Flask-CORS      | Cross-origin frontend and backend communication |
| Amazon DynamoDB | Persistent cloud database                       |
| Boto3           | Python integration with AWS services            |
| AWS CLI         | AWS configuration and database verification     |
| Web Crypto API  | Client-side cryptographic operations            |
| Werkzeug        | Server-side authentication hashing              |
| Git and GitHub  | Version control and team collaboration          |

## 4. System Architecture

The project is divided into three parts:

- **React frontend:** Handles registration, login, the password vault, password generation, and encryption and decryption in the browser.
- **Flask backend:** Receives JSON requests through the REST API, validates input and session tokens, and handles account and vault operations. It receives encrypted vault data, not plaintext credentials.
- **Amazon DynamoDB:** Stores user accounts, encrypted vaults, and session records. Flask connects to the table through Boto3. This replaced the original in-memory storage so data is not lost when the server restarts.

The frontend communicates with Flask using HTTP requests and Bearer tokens for authenticated operations. Flask communicates with DynamoDB using the AWS SDK.

## 5. Project Structure

- CPSC-454-Project/
    - backend/
        - app.py
        - storage.py
        - requirements.txt
    - docs/
        - cryptography.md
    - frontend/
        - public/
            - favicon.svg
            - icons.svg
        - src/
            - assets/
            - App.jsx
            - App.css
            - Login.jsx
            - Register.jsx
            - Vault.jsx
            - api.js
            - crypto.js
            - index.css
            - main.jsx
        - index.html
        - package.json
        - package-lock.json
        - vite.config.js
        - README.md
    - .gitignore
    - README.md
```

### Backend Files

| File               | Description                                                                            |
| ------------------ | -------------------------------------------------------------------------------------- |
| `app.py`           | Flask server, API endpoints, authentication, input validation, and session handling    |
| `storage.py`       | DynamoDB integration, account storage, encrypted vault storage, and session operations |
| `requirements.txt` | Python package dependencies                                                            |

### Frontend Files

| File             | Description                                                                        |
| ---------------- | ---------------------------------------------------------------------------------- |
| `App.jsx`        | Application navigation and session state                                           |
| `Login.jsx`      | Login interface and authentication                                                 |
| `Register.jsx`   | Account registration and password confirmation                                     |
| `Vault.jsx`      | Password management, favorites, search, password generation, and security overview |
| `api.js`         | Communication between the frontend and Flask backend                               |
| `crypto.js`      | Key derivation, encryption, decryption, and password generation                    |
| `App.css`        | Application interface styling                                                      |
| `index.css`      | Global styling                                                                     |
| `main.jsx`       | React application entry point                                                      |
| `package.json`   | Frontend dependencies and execution scripts                                        |
| `vite.config.js` | Vite configuration                                                                 |

### Documentation

| File                   | Description                                                                |
| ---------------------- | -------------------------------------------------------------------------- |
| `docs/cryptography.md` | Cryptographic architecture and algorithm explanations                      |
| `README.md`            | Project documentation, installation, configuration, and usage instructions |

## 6. Prerequisites

Install the following software before running the application:

- Git
- Python 3 (Python 3.12 or 3.13 recommended)
- pip
- Node.js compatible with Vite 8 (Node.js 22.12+ recommended)
- npm
- AWS CLI
- A modern web browser supporting the Web Crypto API
- Authorized AWS credentials with access to the SecureCloudVault DynamoDB table

Verify the installed software:
git --version
python3 --version
pip3 --version
node --version
npm --version
aws --version

```bash
```

Installation resources:

- Git: [https://git-scm.com/downloads](https://git-scm.com/downloads)
- Python: [https://www.python.org/downloads/](https://www.python.org/downloads/)
- Node.js: [https://nodejs.org/](https://nodejs.org/)
- AWS CLI: [https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)

## 7. Clone the Repository

Open Terminal and navigate to the directory where the project will be stored.

```bash
```
Clone the repository: git clone https://github.com/PhilipS148/CPSC-454-Project.git
```bash
```
Navigate to the project directory: cd CPSC-454-Project
```bash
```
Switch to the main branch: git switch main
```bash
```
Retrieve the latest project updates: git pull --ff-only origin main
```bash
```
Verify the repository status: git status
```bash
```

## 8. AWS Configuration and Backend Setup

### Step 1. Configure AWS Credentials

Running the backend, install the AWS CLI and configure the AWS credentials.

Terminal: aws configure --profile securecloudvault-team

```bash
```

Enter the AWS Access Key ID and Secret Access Key

Use these settings:

| Configuration         | Value               |
| --------------------- | ------------------- |
| AWS Access Key ID     | Provided separately |
| AWS Secret Access Key | Provided separately |
| Default region        | us-east-1           |
| Default output format | json                |

Ex:
AWS Access Key ID [None]: <AWS_ACCESS_KEY_ID>
AWS Secret Access Key [None]: <AWS_SECRET_ACCESS_KEY>
Default region name [None]: us-east-1
Default output format [None]: json
```text
```
### Step 2. Verify DynamoDB Access

Run: aws dynamodb describe-table \
  --table-name SecureCloudVault \
  --region us-east-1 \
  --profile securecloudvault-team \
  --query Table.TableStatus \
  --output text
```bash
```

If the connection is successful, the output should be: ACTIVE
```text
```

Active confirms that the configured AWS credentials can describe the DynamoDB table and that the table is active.

The backend also requires permissions to read, create, update, and delete applicable database records.

### Step 3. Set Up the Flask Backend

```

Create a Python virtual environment if one does not already exist: python3 -m venv .venv

Activate the virtual environment on macOS or Linux: source .venv/bin/activate

Windows operating system PowerShell: .\.venv\Scripts\Activate.ps1


Install the required Python packages: pip install flask flask-cors boto3

Install the email validation dependency required by the Flask backend: pip install validate_email

Install the recorded package versions: pip install -r backend/requirements.txt

```

### Step 4. Configure the AWS Environment

Run the following commands in the same Terminal window:
export AWS_PROFILE=securecloudvault-team
export AWS_REGION=us-east-1
export DYNAMODB_TABLE=SecureCloudVault
```bash
```

These commands tell the Flask backend which AWS profile, region, and DynamoDB table to use.

Windows operating system PowerShell:
$env:AWS_PROFILE="securecloudvault-team"
$env:AWS_REGION="us-east-1"
$env:DYNAMODB_TABLE="SecureCloudVault"
```powershell
```

| Environment Variable | Value                   |
| -------------------- | ----------------------- |
| `AWS_PROFILE`        | `securecloudvault-team` |
| `AWS_REGION`         | `us-east-1`             |
| `DYNAMODB_TABLE`     | `SecureCloudVault`      |


### Step 5. Start the Flask Backend
Run: python backend/app.py
```bash
```

The Flask development server should start at: http://127.0.0.1:5000
```text
```

Expected server output:
* Serving Flask app 'app'
* Debug mode: on
* Running on http://127.0.0.1:5000
```text
```

Keep Terminal window open while using the application.

### Step 6. Verify the Flask Backend

Open the following address in a web browser:

[http://127.0.0.1:5000/root](http://127.0.0.1:5000/root)

The expected response is:
{
  "status": "healthy"
}
```json
```

The backend can also be verified using a separate Terminal window: curl http://127.0.0.1:5000/root

```bash
```

The Flask server is running and accepting requests. Database connectivity is verified separately through AWS CLI and application operations.

## 9. Frontend Setup

### Step 1. Open a Second Terminal Window

Keep the Flask backend running in the original Terminal window.

Then open the frontend folder: cd ~/Desktop/CPSC-454-Project/frontend
```bash
```

### Step 2. Install Frontend Dependencies

Run: npm ci
```

Command installs the frontend dependencies using the versions recorded in `package-lock.json`.

### Step 3. Start the React Frontend

Run: npm run dev

The Vite development server should provide a local address similar to: http://localhost:5173

Open the address displayed in Terminal. The Secure Cloud Vault login page should appear. If it appears congrats!!!!

### Step 4. Verify Both Servers

Both servers must remain running while using the application.

| Component               | Address                                                  |
| ----------------------- | -------------------------------------------------------- |
| React frontend          | [http://localhost:5173](http://localhost:5173)           |
| Flask backend           | [http://127.0.0.1:5000](http://127.0.0.1:5000)           |
| Backend health endpoint | [http://127.0.0.1:5000/root](http://127.0.0.1:5000/root) |
| DynamoDB                | AWS us-east-1                                            |

The frontend API address is configured in:

```text
frontend/src/api.js
code: const API_BASE_URL = "http://127.0.0.1:5000";

If the backend address or port changes, update the frontend API configuration accordingly.

## 10. Application Usage

### 10.1 Create an Account

1. Open the Secure Cloud Vault application
2. Select Create one on the login page
3. Enter an email address
4. Create a master password
5. Confirm the master password
6. Select Create account
7. Wait for the registration confirmation
8. Select Sign in

During registration, the browser generates a random salt and derives the authentication and encryption keys locally.

The email address, salt, and derived authentication value are transmitted to the backend. The authentication value is hashed before being stored in DynamoDB.

The master password and encryption key are not transmitted to the backend.

### 10.2 Log In

1. Enter the registered email address.
2. Enter the master password.
3. Select Unlock your vault.
4. Then wait for authentication to complete.

The frontend retrieves the account's salt and derives the required cryptographic keys.

The backend verifies the authentication value and generates a session token when authentication succeeds.

After login, the vault opens.

### 10.3 Add a Password

1. Navigate to All Passwords
2. Select + Add Password
3. Enter the website name
4. Enter the website URL if applicable
5. Enter the username or email address
6. Enter or generate a password
7. Select Save Entry

Required fields:

- Website name
- Username or email
- Password

Optional field:

- Website URL

The updated vault is encrypted in the browser before being transmitted to the backend and stored in DynamoDB.

### 10.4 Edit a Password

1. Locate the saved credential
2. Select Edit
3. Modify the required information
4. Select Save Entry

The updated vault is encrypted again using a newly generated initialization vector.

### 10.5 Delete a Password

1. Locate the saved credential
2. Select Delete
3. Confirm the deletion

After deletion, the browser encrypts the remaining entries and saves the updated vault.

### 10.6 Search Saved Passwords

Enter a website name, username, or URL into the search field.

Search runs in the browser, so search terms are not sent to Flask.

### 10.7 Manage Favorites

1. Now we locate a saved credential.
2. Select the star icon to mark the credential as a favorite.
3. Open Favorites from the sidebar.
4. Select star icon again to remove the credential from favorites.

Favorite selections are included in the encrypted vault and persist in DynamoDB.

### 10.8 Generate a Password

1. Open the Add Password or Edit Entry form.
2. Adjust the password-length slider.
3. Select Generate Password.
4. Review the generated password.
5. Select Save Entry to store the credential.

The generator supports passwords between 12 and 64 characters.

Generated passwords contain uppercase letters, lowercase letters, numbers, and special characters by default.

The generator uses the browser's cryptographically secure random number generator instead of `Math.random()`.

### 10.9 Show or Hide a Password

Saved passwords are hidden by default.

Select Show to reveal a password.

Select Hide to conceal the password.

Password visibility is controlled locally within the application.

### 10.10 Security Overview

Select Security Overview from the sidebar.

The dashboard displays:

- Total saved passwords.
- Strong passwords.
- Passwords requiring attention.
- Password health progress.
- Recommendations for weak or fair passwords.

The password-strength indicator evaluates five conditions:

| Condition                                         | Points |
| ------------------------------------------------- | ------ |
| Password contains at least 8 characters           | 1      |
| Password contains at least 12 characters          | 1      |
| Password contains uppercase and lowercase letters | 1      |
| Password contains a number                        | 1      |
| Password contains a special character             | 1      |

Password-strength classifications:

| Score | Classification |
| ----- | -------------- |
| 0–1   | Weak           |
| 2     | Fair           |
| 3–4   | Good           |
| 5     | Strong         |


### 10.11 Log Out

Select Log out from the navigation bar.

The application requests deletion of the session record from DynamoDB and clears the local application session.

The login page appears after logout.

## 11. Cryptography and Security Architecture

Secure Cloud Vault implements client-side encryption to prevent plaintext vault credentials from being stored in the cloud database.

### 11.1 Zero-Knowledge Design

The system is designed to separate user authentication from vault encryption.

The backend receives:

- Email addresses.
- Random salts.
- Derived authentication values during authentication.
- Hashed authentication values in database storage.
- Encrypted vault contents.
- Initialization vectors.
- Session information.

The backend does not receive:

- Plaintext master passwords.
- Vault encryption keys.
- Plaintext saved passwords.
- Plaintext vault contents.

Vault encryption and decryption occur within the browser.

### 11.2 Cryptographic Configuration

| Security Component            | Configuration  |
| ----------------------------- | -------------- |
| Password-based key derivation | PBKDF2         |
| PBKDF2 hash algorithm         | SHA-256        |
| PBKDF2 iterations             | 600,000        |
| Derived master key material   | 256 bits       |
| Random salt                   | 16 bytes       |
| Key separation                | HKDF-SHA-256   |
| Authentication key            | 256 bits       |
| Vault encryption              | AES-256-GCM    |
| Encryption key                | 256 bits       |
| Initialization vector         | 12 bytes       |
| Authentication tag            | 16 bytes       |
| Session token hashing         | SHA-256        |
| Random number generation      | Web Crypto API |
| Data encoding                 | Base64         |

### 11.3 PBKDF2

Password-Based Key Derivation Function 2 converts the master password into cryptographic key material.

The application uses:

- SHA-256.
- 600,000 iterations.
- A randomly generated 16-byte salt.
- A 256-bit derived output.

The high iteration count makes password guessing more expensive.

The random salt ensures that identical master passwords associated with different salts produce different derived key material.

### 11.4 HKDF

HMAC-Based Extract and Expand Key Derivation Function derives separate cryptographic keys from the PBKDF2 output.

The application uses two distinct derivation contexts:
- vault-encryption
- server-authentication
```text
```

The encryption key is used exclusively for vault encryption and decryption.

The authentication key is used to authenticate the account with the backend.

Separating these keys prevents the authentication value from directly functioning as the vault encryption key.

### 11.5 AES-256-GCM

Advanced Encryption Standard with Galois/Counter Mode provides authenticated encryption for the password vault.

The complete vault is converted into JSON and encrypted as a single data blob.

Each encryption operation generates a new random 12-byte initialization vector.

AES GCM provides confidentiality and integrity verification. Decryption fails when encrypted information has been modified or when an incorrect encryption key is used.

The encryption key is created as a non-extractable CryptoKey through the Web Crypto API.

### 11.6 Encryption Process

1. The browser combines the master password and account salt using PBKDF2-SHA-256 600,000 iterations.
2. HKDF derives two separate keys from the 256-bit output.
   - The authentication key is sent to Flask for account verification.
   - The encryption key stays in the browser and is used with AES-256-GCM.
3. The encrypted vault is sent to Flask and stored in DynamoDB.

### 11.7 Vault Encryption and Storage

When a credential is added, edited, deleted, or marked as a favorite:

1. The frontend updates the vault data
2. The vault is serialized into JSON
3. A random initialization vector is generated
4. AES 256 GCM encrypts the vault
5. The ciphertext and initialization vector are encoded using Base64
6. The encrypted information is transmitted to Flask
7. Flask stores the encrypted information in DynamoDB

### 11.8 Vault Retrieval and Decryption

When a user logs in:

1. Frontend requests the encrypted vault using the session token
2. Flask validates the session
3. Flask retrieves the encrypted vault from DynamoDB
4. Ciphertext and initialization vector are returned to the browser
5. Browser decrypts the vault using the locally derived encryption key
6. Decrypted credentials are displayed in the application

If the vault cannot be retrieved or decrypted, the application prevents subsequent vault writes to reduce the risk of overwriting existing information.

### 11.9 Authentication Security

The backend uses Werkzeug's password hashing functionality to hash derived authentication values before storing them.

Authentication requests are verified against the stored authentication hash.

The master password is not stored in DynamoDB.

### 11.10 Session Security

The backend generates session tokens using Python's `secrets` module.

Session tokens are hashed using SHA-256 before being used as DynamoDB record identifiers.

Authenticated API requests include the session token in the Authorization header: Authorization: Bearer <SESSION_TOKEN>
```text
```
Expired sessions are rejected and removed when accessed.

Logout requests delete the corresponding server-side session record.

Additional cryptographic documentation is available in: docs/cryptography.md
```text
```

## 12. Amazon DynamoDB Database

### 12.1 Database Configuration

| Configuration      | Value                 |
| ------------------ | --------------------- |
| AWS service        | Amazon DynamoDB       |
| Table name         | SecureCloudVault      |
| AWS region         | us-east-1             |
| Partition key      | email                 |
| Partition key type | String                |
| AWS profile        | securecloudvault-team |
| Session duration   | 3,600 seconds         |

All records are stored in one DynamoDB table.

User account information and encrypted vault contents share the same user record. Session records are stored separately within the same table.

### 12.2 User Account Attributes

| Attribute   | Description                                 |
| ----------- | ------------------------------------------- |
| `email`     | Unique account identifier and partition key |
| `salt`      | Base64-encoded random salt                  |
| `auth_hash` | Hashed authentication value                 |

Example account record:
{
  "email": "demo@example.com",
  "salt": "<BASE64_SALT>",
  "auth_hash": "<HASHED_AUTHENTICATION_VALUE>"
}
```json
```

### 12.3 Encrypted Vault Attributes

| Attribute    | Description                                           |
| ------------ | ----------------------------------------------------- |
| `email`      | Account identifier                                    |
| `iv`         | Base64-encoded initialization vector                  |
| `ciphertext` | Base64-encoded encrypted vault and authentication tag |

Example user record containing encrypted vault data:
{
  "email": "demo@example.com",
  "salt": "<BASE64_SALT>",
  "auth_hash": "<HASHED_AUTHENTICATION_VALUE>",
  "iv": "<BASE64_IV>",
  "ciphertext": "<ENCRYPTED_VAULT_DATA>"
}
```json
```

Plaintext website names, usernames, passwords, URLs, and favorite selections are contained within the encrypted vault rather than stored as separate plaintext database attributes.

### 12.4 Session Attributes

| Attribute    | Description                                           |
| ------------ | ----------------------------------------------------- |
| `email`      | Session record identifier containing the hashed token |
| `user_email` | Email address associated with the session             |
| `expires_at` | Session expiration as a Unix timestamp                |

Example session record:
{
  "email": "SESSION#<SHA256_TOKEN_HASH>",
  "user_email": "demo@example.com",
  "expires_at": 1796202000
}
```json
```

The raw session token is returned to the frontend and is not stored directly in DynamoDB.

### 12.5 Database Operations

| Function           | Purpose                                               |
| ------------------ | ----------------------------------------------------- |
| `create_user()`    | Create an account and prevent duplicate email records |
| `get_user()`       | Retrieve account information                          |
| `save_vault()`     | Update encrypted vault contents                       |
| `get_vault()`      | Retrieve encrypted vault contents                     |
| `_session_key()`   | Generate a hashed session record identifier           |
| `create_session()` | Create a new authenticated session                    |
| `get_session()`    | Retrieve and validate a session                       |
| `delete_session()` | Delete a session record                               |

### 12.6 AWS IAM Permissions

The configured AWS credentials require access to the SecureCloudVault table.

Required DynamoDB operations:

- `dynamodb:DescribeTable`
- `dynamodb:GetItem`
- `dynamodb:PutItem`
- `dynamodb:UpdateItem`
- `dynamodb:DeleteItem`

Permissions should be restricted to the required DynamoDB table using AWS IAM.

AWS credentials should not be embedded in Python files, JavaScript files, or project documentation.

### 12.7 Session Expiration and DynamoDB TTL

The backend enforces session expiration using the `expires_at` attribute.

DynamoDB Time to Live (TTL) can provide additional automatic cleanup of expired session records when enabled on the `expires_at` attribute.

Verify the table's TTL configuration:
aws dynamodb describe-time-to-live \
  --table-name SecureCloudVault \
  --region us-east-1 \
  --profile securecloudvault-team
```bash
```

An enabled TTL configuration should report:
{
  "TimeToLiveDescription": {
    "TimeToLiveStatus": "ENABLED",
    "AttributeName": "expires_at"
  }
}
```json
```

Automatic TTL deletion is asynchronous. The backend independently validates expiration to prevent expired sessions from remaining authorized while awaiting database cleanup.

## 13. REST API Documentation

Base URL: http://127.0.0.1:5000

```text
```

### API Endpoints

| Method | Endpoint        | Authentication | Description              |
| ------ | --------------- | -------------- | ------------------------ |
| GET    | `/root`         | No             | Backend health check     |
| POST   | `/api/register` | No             | Create an account        |
| POST   | `/api/salt`     | No             | Retrieve account salt    |
| POST   | `/api/login`    | No             | Authenticate an account  |
| GET    | `/api/vault`    | Yes            | Retrieve encrypted vault |
| POST   | `/api/vault`    | Yes            | Save encrypted vault     |
| POST   | `/api/logout`   | Bearer token   | Delete session           |

### 13.1 Backend Health Check

```text
- GET /root
```
Response: {
  "status": "healthy"
}
```json
```
Status code: `200 OK`

### 13.2 Register an Account

```text
- POST /api/register
```
Request body:
{
  "email": "demo@example.com",
  "salt": "<BASE64_SALT>",
  "auth_key": "<DERIVED_AUTHENTICATION_KEY>"
}
```json
```
Successful response:
{
  "success": "Registration completed successfully"
}
```json
```

Status code: `201 Created`

### 13.3 Retrieve Account Salt

```text
- POST /api/salt
```
Request body: {
  "email": "demo@example.com"
}

```json
```
Successful response:{
  "salt": "<BASE64_SALT>"
}
```json
```

Status code: `200 OK`

### 13.4 Authenticate an Account

```text
- POST /api/login
```
Request body: {
  "email": "demo@example.com",
  "auth_key": "<DERIVED_AUTHENTICATION_KEY>"
}
```json
```
Successful response: {
  "token": "<SESSION_TOKEN>"
}
```json
```
Status code: `200 OK`

### 13.5 Retrieve an Encrypted Vault

```text
- GET /api/vault
```

Required header: - Authorization: Bearer <SESSION_TOKEN>
```text
```
Successful response: {
  "iv": "<BASE64_IV>",
  "ciphertext": "<ENCRYPTED_VAULT_DATA>"
}
```json
```
An account without saved vault data receives: {
  "empty": true
}
```json
```

Status code: `200 OK`

### 13.6 Save an Encrypted Vault

```text
- POST /api/vault
```
Required headers: Authorization: Bearer <SESSION_TOKEN>
Content-Type: application/json
```text
```

Request body: {
  "iv": "<BASE64_IV>",
  "ciphertext": "<ENCRYPTED_VAULT_DATA>"
}

```json
```

Successful response: {
  "success": "Vault saved successfully"
}
```json
```

Status code: `200 OK`

### 13.7 Log Out

```text
- POST /api/logout
```

Required header: Authorization: Bearer <SESSION_TOKEN>
```text
```

Successful response: {
  "success": "Logged out"
}
```json
```

Status code: `200 OK`

### 13.8 HTTP Status Codes

| Status Code | Description                                    |
| ----------- | ---------------------------------------------- |
| 200         | Successful request                             |
| 201         | Account successfully created                   |
| 400         | Invalid request, input, or duplicate account   |
| 401         | Invalid authentication or unauthorized request |
| 404         | Requested account not found                    |
| 413         | Request exceeds the configured size limit      |
| 500         | Internal server or database error              |

### 13.9 Backend Input Limits

| Input                        | Requirement                |
| ---------------------------- | -------------------------- |
| Email                        | Maximum 254 characters     |
| Base64 salt                  | 24 characters              |
| Base64 authentication key    | 44 characters              |
| Base64 initialization vector | 16 characters              |
| Ciphertext                   | Maximum 250,000 characters |
| HTTP request body            | Maximum 300,000 bytes      |

These limits are enforced by the backend to reject incorrectly sized inputs and excessively large requests.

## 14. Testing and Verification

Use demonstration accounts and sample credentials during testing. Do not use actual personal or sensitive passwords.

### 14.1 Database Connection Test

Run:

aws dynamodb describe-table \
  --table-name SecureCloudVault \
  --region us-east-1 \
  --profile securecloudvault-team \
  --query Table.TableStatus \
  --output text

```bash

```

Expected result: ACTIVE
```text
```

### 14.2 Backend Health Test

Run: curl http://127.0.0.1:5000/root

```bash
```
Expected result: {
  "status": "healthy"
}
```json
```

### 14.3 Unauthorized Vault Access Test

Run: curl -i http://127.0.0.1:5000/api/vault

```bash
```

Expected result: HTTP/1.1 401 UNAUTHORIZED

```text
```

The backend should reject vault access without a valid session token.

### 14.4 Account Registration Test

1. Open the frontend.
2. Register a demonstration account.
3. Confirm successful registration.
4. Attempt to register using the same email address.

Expected results:

- The initial account registration succeeds.
- Duplicate registration is rejected.

### 14.5 Authentication Test

1. Enter a registered email address.
2. Enter an incorrect master password.
3. Confirm that authentication fails.
4. Enter the correct master password.
5. Confirm that the vault opens.

Expected results:

- Invalid authentication is rejected.
- Valid authentication creates a session and opens the vault.

### 14.6 Password Management Test

1. Add a demonstration credential.
2. Edit the credential.
3. Search for the credential.
4. Mark the credential as a favorite.
5. Open the Favorites view.
6. Show and hide the password.
7. Delete the credential.

Expected results:

- Credential operations complete successfully.
- Changes remain available after logging out and logging back in.

### 14.7 Password Generator Test

1. Open the Add Password form.
2. Set the password length to 12 characters.
3. Generate a password.
4. Repeat using 20 and 64 characters.
5. Verify the generated password lengths.
6. Verify the presence of uppercase letters, lowercase letters, numbers, and special characters.

Expected result: The generated passwords match the selected length and include all default character categories.

### 14.8 Security Overview Test

1. Add a weak demonstration password.
2. Add a generated password.
3. Open Security Overview.
4. Review the password counts and strength classifications.

Expected result: The security statistics reflect the saved credentials and their calculated strength scores.

### 14.9 Persistent Storage Test

1. Register a demonstration account.
2. Log in.
3. Add a demonstration credential.
4. Log out.
5. Stop the Flask backend using `Ctrl + C`.
6. Restart the backend: python backend/app.py
```bash
```

7. Log in using the same account.
8. Retrieve the saved credential.

Expected result: The saved credential remains available after the backend restart because the encrypted vault is stored in DynamoDB.

### 14.10 User Isolation Test

1. Create two separate demonstration accounts.
2. Save different credentials under each account.
3. Log out of the first account.
4. Log in to the second account.
5. Verify the displayed credentials.

Expected result: Each account retrieves its own encrypted vault rather than another account's credentials.

### 14.11 Database Encryption Verification

1. Create a demonstration account.
2. Add a sample credential.
3. Open the AWS Management Console.
4. Navigate to DynamoDB.
5. Select the `SecureCloudVault` table.
6. Open **Explore table items**.
7. Locate the demonstration account record.
8. Inspect the `iv` and `ciphertext` attributes.

Expected result: The stored vault appears as encrypted Base64-encoded data rather than readable website names, usernames, or passwords.

### 14.12 Logout and Session Test

1. Log in to a demonstration account.
2. Verify that the vault is accessible.
3. Select Log out.
4. Verify that the login screen appears.
5. Verify that the corresponding session record is removed from DynamoDB.
6. Attempt an authenticated request using the previous session token in a controlled test.

Expected result:

The previous session token no longer provides access to the vault after successful server-side logout.

### 14.13 Frontend Build and Lint Verification

Verify use command: - cd ~/Desktop/CPSC-454-Project/frontend
```bash
```
Check the frontend source code: npm run lint
```bash
```
Create a production frontend build: npm run build
```bash
```
Preview the generated build: npm run preview
```bash
```

The build command verifies that the frontend can be compiled successfully. The preview command serves the generated frontend build locally.

The Flask backend must remain running for API-dependent functionality.

## 15. Troubleshooting

### AWS Credentials Not Found

Possible error: Unable to locate credentials
```text
```
Configure the AWS profile: aws configure --profile securecloudvault-team
```bash
```
Set the environment variable: export AWS_PROFILE=securecloudvault-team
```bash
```
Then make sure the configured AWS identity: aws sts get-caller-identity \
  --profile securecloudvault-team
```bash
```

### AWS Access Denied

Possible error: AccessDeniedException
```text
```

Verify that the configured AWS identity has the required DynamoDB permissions.

Confirm that the correct AWS profile, region, and table name are being used.

Contact the authorized AWS project administrator if additional permissions are required.

### DynamoDB Table Not Found

Possible error: ResourceNotFoundException
```text
```
Make sure the database configuration: export AWS_REGION=us-east-1
export DYNAMODB_TABLE=SecureCloudVault
```bash
```
The table status should be : aws dynamodb describe-table \
  --table-name SecureCloudVault \
  --region us-east-1 \
  --profile securecloudvault-team
```bash
```
### Python Module Not Found

Possible error: ModuleNotFoundError
```text
```
Activate the virtual environment: source .venv/bin/activate
```bash
```
Install the required packages: pip install flask flask-cors boto3 validate_email
```bash
```
Restart the Flask backend: python backend/app.py
```bash
```

### Frontend Cannot Reach the Server

Possible error: Cannot reach the server
```text
```
Check that the Flask backend is running: curl http://127.0.0.1:5000/root
```bash
```
Confirm that `frontend/src/api.js` contains the correct backend address: const API_BASE_URL = "http://127.0.0.1:5000";
```javascript
```
### Frontend Dependencies Missing
Project directory, open the frontend folder: cd frontend
```bash
```
Install the dependencies: npm ci
```bash
```
Start the frontend: npm run dev
```bash
```
## 16. Security Practices

The application implements the following security practices:

- Client-side vault encryption
- Separation of authentication and encryption keys
- Random salt generation
- PBKDF2 with 600,000 iterations
- AES-256-GCM authenticated encryption
- Random initialization vectors for vault encryption
- Non-extractable browser encryption keys
- Server-side authentication hashing
- Cryptographically secure session tokens
- Hashed session identifiers
- Session expiration
- Server-side session deletion
- Backend input validation
- Request size restrictions
- Duplicate account prevention
- Protection against vault overwrites following failed retrieval
- AWS IAM permission restrictions as part of the deployment configuration
- Local AWS credential configuration

The `.gitignore` file excludes common sensitive and generated files, including:
.venv
.env
.env.*
.aws/
*.pem
*.key
node_modules/
__pycache__/
```text
```

## 17. Project Limitations

Secure Cloud Vault is an academic password management prototype designed to demonstrate cloud computing and security concepts.

The current implementation uses:

- A local Flask development server
- Local HTTP communication between the frontend and backend
- A single encrypted vault blob per account
- A basic password-strength assessment
- One-hour authenticated sessions
- Browser-based cryptographic key management

Production deployment would require additional security measures, including:

- HTTPS and TLS configuration
- Production-grade backend hosting
- Restricted CORS configuration
- Authentication rate limiting
- Additional master password requirements
- Multi-factor authentication
- Security monitoring and auditing
- Concurrent vault update protection
- Database backup and recovery procedures
- Independent security testing and review

The application should be used with demonstration credentials rather than real sensitive information.

## 18. Project Contributors

**California State University, Fullerton**

**Course:** CPSC 454 — Cloud Computing and Security

**Project:** Secure Cloud Vault

- Sheikh Sabah Ali
- Adrian Zacapala
- Anup Gurung
- Philip Sanchez

## 19. References

- Amazon DynamoDB Documentation\
  [https://docs.aws.amazon.com/dynamodb/](https://docs.aws.amazon.com/dynamodb/)
- AWS Command Line Interface Documentation\
  [https://docs.aws.amazon.com/cli/](https://docs.aws.amazon.com/cli/)
- AWS Identity and Access Management Documentation\
  [https://docs.aws.amazon.com/iam/](https://docs.aws.amazon.com/iam/)
- Boto3 Documentation\
  [https://boto3.amazonaws.com/v1/documentation/api/latest/index.html](https://boto3.amazonaws.com/v1/documentation/api/latest/index.html)
- Flask Documentation\
  [https://flask.palletsprojects.com/](https://flask.palletsprojects.com/)
- React Documentation\
  [https://react.dev/](https://react.dev/)
- Vite Documentation\
  [https://vite.dev/](https://vite.dev/)
- Web Crypto API Documentation\
  [https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)
- Python Documentation\
  [https://docs.python.org/3/](https://docs.python.org/3/)
- Project Cryptography Documentation\
  docs/cryptography.md
- Project Repository\
  [https://github.com/PhilipS148/CPSC-454-Project](https://github.com/PhilipS148/CPSC-454-Project)

---

**Secure Cloud Vault | CPSC 454 | California State University, Fullerton**
