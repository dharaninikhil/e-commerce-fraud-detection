# ===============================================
# 📦 Data Preprocessing Module
# ===============================================

import pandas as pd
from sklearn.preprocessing import LabelEncoder, StandardScaler

def preprocess_data(csv_path):
    """
    Loads dataset, encodes categorical features,
    scales data and returns processed outputs.
    """

    # Load dataset
    df = pd.read_csv(csv_path)

    # Target column
    TARGET_COL = "is_fraud"

    # Categorical columns (MUST match your notebook)
    categorical_cols = ["payment_method", "device_type", "location"]

    # Label Encoding
    label_encoders = {}
    for col in categorical_cols:
        le = LabelEncoder()
        df[col] = le.fit_transform(df[col])
        label_encoders[col] = le

    # Split features & target
    X = df.drop(TARGET_COL, axis=1)
    y = df[TARGET_COL]

    # Scaling
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)

    return X_scaled, y, scaler, label_encoders
