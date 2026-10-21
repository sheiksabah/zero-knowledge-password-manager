1. Configure AWS Credentials

Before running the backend, install the AWS CLI and configure your AWS credentials.

Open Terminal on your computer and run:

aws configure --profile securecloudvault-team

Enter the AWS Access Key ID and Secret Access Key that I provide separately.

Use these settings:

Default region: us-east-1

Default output format: json

AWS credentials should be configured locally and must not be uploaded to GitHub.

2. Verify DynamoDB Access

Run:

aws dynamodb describe-table \
  --table-name SecureCloudVault \
  --region us-east-1 \
  --profile securecloudvault-team \
  --query Table.TableStatus \
  --output text

If the connection is successful, the output should be:

ACTIVE

3. Set Up the Flask Backend

Navigate to the CPSC-454-Project directory.

Create a Python virtual environment if you do not already have one:

python3 -m venv .venv

Activate the virtual environment on macOS or Linux:

source .venv/bin/activate

Install the required Python packages:

pip install flask flask-cors boto3

4. Configure the AWS Environment

Run the following commands in the same Terminal window:

export AWS_PROFILE=securecloudvault-team
export AWS_REGION=us-east-1
export DYNAMODB_TABLE=SecureCloudVault

These commands tell the Flask backend which AWS profile, region, and DynamoDB table to use.

5. Start the Flask Backend

From the project's root directory, run:

python backend/app.py

The Flask development server should start at:

http://127.0.0.1:5000