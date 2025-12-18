# ===============================================
# 🤖 Model Training Script
# ===============================================

import pickle
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier, StackingClassifier
from sklearn.linear_model import LogisticRegression
import lightgbm as lgb
from xgboost import XGBClassifier

from data_preprocessing import preprocess_data

# ===============================================
# Load & Preprocess Data
# ===============================================

X, y, scaler, label_encoders = preprocess_data(
    "../dataset/transactions.csv"
)

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# ===============================================
# Define Models
# ===============================================

rf = RandomForestClassifier(n_estimators=100, random_state=42)
xgb = XGBClassifier(use_label_encoder=False, eval_metric="logloss")
lgbm = lgb.LGBMClassifier()

estimators = [
    ("rf", rf),
    ("xgb", xgb),
    ("lgbm", lgbm)
]

final_model = StackingClassifier(
    estimators=estimators,
    final_estimator=LogisticRegression()
)

# ===============================================
# Train Model
# ===============================================

print("🚀 Training model...")
final_model.fit(X_train, y_train)
print("✅ Training completed")

# ===============================================
# Save Model & Preprocessing Objects
# ===============================================

with open("../backend/fraud_model.pkl", "wb") as f:
    pickle.dump(final_model, f)

with open("../backend/scaler.pkl", "wb") as f:
    pickle.dump(scaler, f)

with open("../backend/label_encoders.pkl", "wb") as f:
    pickle.dump(label_encoders, f)

print("📦 Model, scaler, and encoders saved successfully")
