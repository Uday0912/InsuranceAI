# from flask import Flask, request, jsonify
# import os
# import numpy as np

# app = Flask(__name__)


# def simple_model(payload):
#     """Very simple heuristic placeholder."""
#     dur = float(payload.get("dur", 0))
#     calls = float(payload.get("num_calls", 0))
#     base = min(0.95, 0.2 + dur / 400 + calls * 0.05)
#     priority = "high" if base > 0.6 else "medium" if base > 0.35 else "low"
#     return {
#         "probability": round(base, 2),
#         "priority": priority,
#         "explanations": {"dur": dur, "num_calls": calls}
#     }


# @app.route("/predict", methods=["POST"])
# def predict():
#     payload = request.get_json(force=True)
#     result = simple_model(payload)
#     return jsonify(result)


# @app.route("/train", methods=["POST"])
# def train():
#     # Placeholder training hook
#     return jsonify({"status": "ok", "message": "Training stub"}), 201


# if __name__ == "__main__":
#     host = os.getenv("HOST", "0.0.0.0")
#     port = int(os.getenv("PORT", "8000"))
#     app.run(host=host, port=port)





from flask import Flask, request, jsonify
import joblib
import pandas as pd
import os

app = Flask(__name__)

# Load model from current folder
model = joblib.load("model_xgb.pkl")


@app.route("/predict", methods=["POST"])
def predict():

    payload = request.get_json(force=True)

    # Convert to DataFrame
    df = pd.DataFrame([payload])

    # Predict
    proba = model.predict_proba(df)[0][1]
    pred = model.predict(df)[0]

    return jsonify({
        "prediction": "yes" if pred == 1 else "no",
        "probability": float(round(proba, 4)),
        "input": payload
    })


@app.route("/train", methods=["POST"])
def retrain():
    return jsonify({"message": "Run train.py manually"}), 200


if __name__ == "__main__":
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", 8000))
    app.run(host=host, port=port)
