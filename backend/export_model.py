"""
Exports the exact Logistic Regression pipeline from CE_2(FINAL) (1).ipynb
(Cells 45-48) to backend/model/final_model.pkl.

This script reproduces the notebook preprocessing and training logic verbatim
without altering hyperparameters, feature order, scaling, or target mapping.
"""

from pathlib import Path
import joblib
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, f1_score, precision_score, recall_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

DEFAULT_DATASET_PATH = Path(r"C:\Users\hp\Downloads\cleaned_heart_disease_dataset.csv")
MODEL_OUTPUT_PATH = Path(__file__).resolve().parent / "model" / "final_model.pkl"


def main():
    dataset_path = DEFAULT_DATASET_PATH
    if not dataset_path.exists():
        raise FileNotFoundError(
            f"Dataset not found at {dataset_path}. "
            "Please place cleaned_heart_disease_dataset.csv at that path."
        )

    clean_df = pd.read_csv(dataset_path)

    # Exact feature and target separation from notebook Cell 45
    X_log = clean_df.drop(["target", "patient_id"], axis=1)
    y_log = clean_df["target"]

    # Exact train/test split from notebook Cell 46
    X_train_log, X_test_log, y_train_log, y_test_log = train_test_split(
        X_log,
        y_log,
        test_size=0.20,
        random_state=42,
    )

    # Exact preprocessing + Logistic Regression model from notebook Cells 47-48 & 168
    model_pipeline = make_pipeline(
        StandardScaler(),
        LogisticRegression(max_iter=1000),
    )
    model_pipeline.fit(X_train_log, y_train_log)

    # Verify evaluation metrics match notebook Cell 50
    y_pred_log = model_pipeline.predict(X_test_log)
    print(f"Accuracy:  {accuracy_score(y_test_log, y_pred_log):.6f}")
    print(f"Precision: {precision_score(y_test_log, y_pred_log):.6f}")
    print(f"Recall:    {recall_score(y_test_log, y_pred_log):.6f}")
    print(f"F1 Score:  {f1_score(y_test_log, y_pred_log):.6f}")

    MODEL_OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    joblib.dump(model_pipeline, MODEL_OUTPUT_PATH)
    print(f"Saved pipeline to: {MODEL_OUTPUT_PATH}")


if __name__ == "__main__":
    main()
