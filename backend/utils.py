import numpy as np
from config import FEATURE_COLUMNS, CATEGORICAL_COLUMNS

def preprocess_input(data, scaler, label_encoders):
    row = []

    for col in FEATURE_COLUMNS:
        value = data[col]

        # Apply LabelEncoder for categorical columns
        if col in CATEGORICAL_COLUMNS:
            if value not in label_encoders[col].classes_:
                raise ValueError(f"Unknown category '{value}' for {col}")
            value = label_encoders[col].transform([value])[0]

        row.append(value)

    X = np.array([row])
    X = scaler.transform(X)

    return X
