# import pandas as pd

# def load_data(path="dataset/train.csv"):
#   return pd.read_csv(path)

# if __name__ == "__main__":
#   df = load_data()
#   print(df.head())




#RandomForestClassifier

# import pandas as pd
# from sklearn.model_selection import train_test_split
# from sklearn.preprocessing import OneHotEncoder
# from sklearn.compose import ColumnTransformer
# from sklearn.pipeline import Pipeline
# from sklearn.ensemble import RandomForestClassifier
# import joblib

# def train_model(csv_path="dataset/train.csv", model_path="model.pkl"):

#     # Load data
#     df = pd.read_csv(csv_path)

#     # Separate features and target
#     X = df.drop(columns=["yes/no"])
#     y = df["yes/no"].map({"yes": 1, "no": 0})  # convert to binary

#     # Categorical columns
#     categorical_cols = [
#         "job", "marital", "education_qual",
#         "call_type", "mon", "prev_outcome"
#     ]

#     # Numerical columns
#     numeric_cols = ["age", "day", "dur", "num_calls"]

#     # Define preprocessing
#     preprocessor = ColumnTransformer(
#         transformers=[
#             ("cat", OneHotEncoder(handle_unknown="ignore"), categorical_cols),
#             ("num", "passthrough", numeric_cols)
#         ]
#     )

#     # Model
#     model = RandomForestClassifier(
#         n_estimators=200,
#         random_state=42
#     )

#     # Build pipeline
#     clf = Pipeline(steps=[
#         ("preprocessor", preprocessor),
#         ("classifier", model)
#     ])

#     # Train-test split
#     X_train, X_test, y_train, y_test = train_test_split(
#         X, y, test_size=0.2, random_state=42
#     )

#     # Train model
#     clf.fit(X_train, y_train)

#     # Accuracy reports
#     print("Train accuracy:", clf.score(X_train, y_train))
#     print("Test accuracy:", clf.score(X_test, y_test))

#     # Save model
#     joblib.dump(clf, model_path)
#     print("MODEL SAVED at", model_path)


# if __name__ == "__main__":
#     train_model()



#XGBoost Version

import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from xgboost import XGBClassifier
import joblib
import os

def train_model(csv_path="../dataset/train.csv", model_path="model_xgb.pkl"):

    # Load dataset
    df = pd.read_csv(csv_path)

    # Separate features and target
    X = df.drop(columns=["yes/no"])
    y = df["yes/no"].map({"yes": 1, "no": 0})

    # Categorical columns
    categorical_cols = [
        "job", "marital", "education_qual",
        "call_type", "mon", "prev_outcome"
    ]

    # Numerical columns
    numeric_cols = ["age", "day", "dur", "num_calls"]

    # Preprocessing pipeline
    preprocessor = ColumnTransformer(
        transformers=[
            ("cat", OneHotEncoder(handle_unknown="ignore"), categorical_cols),
            ("num", "passthrough", numeric_cols),
        ]
    )

    # XGBoost model
    model = XGBClassifier(
        n_estimators=300,
        learning_rate=0.05,
        max_depth=6,
        subsample=0.9,
        colsample_bytree=0.9,
        random_state=42,
        eval_metric="logloss"
    )

    # Complete pipeline
    clf = Pipeline(steps=[
        ("preprocessor", preprocessor),
        ("classifier", model),
    ])

    # Train-test split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    # Fit model
    clf.fit(X_train, y_train)

    # Accuracy
    print("Train accuracy:", clf.score(X_train, y_train))
    print("Test accuracy:", clf.score(X_test, y_test))

    # Save model into ml-service folder
    joblib.dump(clf, model_path)
    print("MODEL SAVED →", model_path)


if __name__ == "__main__":
    train_model()
