# Fraud Detection Backend API

This is a Flask-based API for fraud detection using a trained machine learning model.

## Setup

1. Ensure you have Python 3.14 and the virtual environment set up.
2. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

## Running the API

Run the Flask app:
```
python app.py
```

The API will be available at `http://localhost:5000`

## Endpoints

- `GET /`: Health check
- `POST /predict`: Predict fraud for a transaction

### Predict Endpoint

Send a POST request with JSON data containing transaction features:

```json
{
  "transaction_id": 1,
  "amount": 150.50,
  "payment_method": "credit_card",
  "device_type": "mobile",
  "location": "US"
}
```

Response:
```json
{
  "is_fraud": 0,
  "fraud_probability": 0.123
}
```

Note: The `transaction_id` is not used in prediction, but included for reference.