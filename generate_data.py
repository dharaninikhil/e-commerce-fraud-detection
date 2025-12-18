import pandas as pd
import numpy as np

# Set random seed for reproducibility
np.random.seed(42)

# Number of transactions
n = 10000

# Generate data
data = {
    'transaction_id': range(1, n+1),
    'amount': np.random.exponential(100, n).round(2),  # Exponential distribution for amounts
    'is_fraud': np.random.choice([0, 1], n, p=[0.95, 0.05]),  # 5% fraud
    'payment_method': np.random.choice(['credit_card', 'debit_card', 'paypal', 'bank_transfer'], n),
    'device_type': np.random.choice(['mobile', 'desktop', 'tablet'], n),
    'location': np.random.choice(['US', 'UK', 'CA', 'AU', 'DE'], n)
}

# Create DataFrame
df = pd.DataFrame(data)

# Save to CSV
df.to_csv('../dataset/transactions.csv', index=False)

print("Generated transactions.csv with", n, "rows")