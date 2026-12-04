# Secure Cloud Vault

**By Sheikh Sabah Ali, Philip Sanchez**

**With contributions from:** Anup Gurung, Adrian Zacapala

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

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| JavaScript | Client-side application logic |
| HTML | Web application structure |
| CSS | Application styling |
| Vite | Frontend development server and build tool |
| Python | Backend application logic |
| Flask | REST API and server-side processing |
| Flask-CORS | Cross-origin frontend and backend communication |
| Amazon DynamoDB | Persistent cloud database |
| Boto3 | Python integration with AWS services |
| AWS CLI | AWS configuration and database verification |
| Web Crypto API | Client-side cryptographic operations |
| Werkzeug | Server-side authentication hashing |
| Git and GitHub | Version control and team collaboration |

## 4. System Architecture

The project is divided into three parts:

- **React frontend:** Handles registration, login, the password vault, password generation, and encryption and decryption in the browser.
- **Flask backend:** Receives JSON requests through the REST API, validates input and session tokens, and handles account and vault operations. It receives encrypted vault data, not plaintext credentials.
- **Amazon DynamoDB:** Stores user accounts, encrypted vaults, and session records. Flask connects to the table through Boto3. This replaced the original in-memory storage so data is not lost when the server restarts.

The frontend communicates with Flask using HTTP requests and Bearer tokens for authenticated operations. Flask communicates with DynamoDB using the AWS SDK.

## 5. Project Structure

```text
CPSC-454-Project/
├── backend/
│   ├── app.py
│   ├── storage.py
│   └── requirements.txt
├── docs/
│   └── cryptography.md
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Vault.jsx
│   │   ├── api.js
│   │   ├── crypto.js
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── README.md
├── .gitignore
└── README.md
