'''
Stores Users and Vault entries here until DynamoDB is implemented
'''
import hashlib
import os
import secrets
import time

import boto3
from botocore.exceptions import ClientError

# DYNAMODB CONFIGURATION

AWS_REGION = os.getenv("AWS_REGION", "us-east-1")
TABLE_NAME = os.getenv("DYNAMODB_TABLE", "SecureCloudVault")

dynamodb = boto3.resource(
    "dynamodb",
    region_name=AWS_REGION
)

table = dynamodb.Table(TABLE_NAME)

# USER STORAGE

def create_user(email, salt, auth_hash):
    try:
        table.put_item(
            Item={
                "email": email,
                "salt": salt,
                "auth_hash": auth_hash
            },
            ConditionExpression="attribute_not_exists(email)"
        )
        return True

    except ClientError as error:
        if error.response["Error"]["Code"] == "ConditionalCheckFailedException":
            return False
        raise


def get_user(email):
    response = table.get_item(
        Key={"email": email}
    )

    return response.get("Item")

# ENCRYPTED VAULT STORAGE

def save_vault(email, iv, ciphertext):
    table.update_item(
        Key={"email": email},
        UpdateExpression="SET iv = :iv, ciphertext = :ciphertext",
        ExpressionAttributeValues={
            ":iv": iv,
            ":ciphertext": ciphertext
        },
        ConditionExpression="attribute_exists(email)"
    )


def get_vault(email):
    response = table.get_item(
        Key={"email": email}
    )

    item = response.get("Item")

    if not item or "iv" not in item or "ciphertext" not in item:
        return None

    return {
        "iv": item["iv"],
        "ciphertext": item["ciphertext"]
    }


# SESSION STORAGE

SESSION_TIMEOUT = 3600


def _session_key(token):
    token_hash = hashlib.sha256(token.encode("utf-8")).hexdigest()
    return f"SESSION#{token_hash}"


def create_session(email):
    token = secrets.token_urlsafe(32)
    expires_at = int(time.time()) + SESSION_TIMEOUT

    table.put_item(
        Item={
            "email": _session_key(token),
            "user_email": email,
            "expires_at": expires_at
        },
        ConditionExpression="attribute_not_exists(email)"
    )

    return token


def get_session(token):
    if not token:
        return None

    response = table.get_item(
        Key={"email": _session_key(token)},
        ConsistentRead=True
    )

    session = response.get("Item")

    if session is None:
        return None

    if int(time.time()) >= int(session["expires_at"]):
        table.delete_item(
            Key={"email": _session_key(token)}
        )
        return None

    return session["user_email"]


def delete_session(token):
    if not token:
        return False

    response = table.delete_item(
        Key={"email": _session_key(token)},
        ReturnValues="ALL_OLD"
    )

    return "Attributes" in response