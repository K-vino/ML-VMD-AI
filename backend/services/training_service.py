"""
Training Service
Handles model training, evaluation, and experiment management
"""
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    mean_squared_error, mean_absolute_error, r2_score,
    silhouette_score, confusion_matrix
)
from typing import Dict, Any, Tuple
import uuid

# Import algorithm modules
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(__file__)))

from algorithms.linear_models import LINEAR_MODELS
from algorithms.tree_ensemble_models import TREE_ENSEMBLE_MODELS
from algorithms.clustering_models import CLUSTERING_MODELS
from storage.model_registry import model_registry

# Combine all models
ALL_MODELS = {
    **LINEAR_MODELS,
    **TREE_ENSEMBLE_MODELS,
    **CLUSTERING_MODELS
}

class TrainingService:
    def __init__(self):
        self.label_encoders = {}
        self.scalers = {}
    
    def preprocess_data(self, df: pd.DataFrame, target_col: str = None, task_type: str = "classification"):
        """Preprocess data for training"""
        X = df.copy()
        y = None
        
        if target_col and target_col in X.columns:
            y = X.pop(target_col)
        
        # Encode categorical features
        for col in X.select_dtypes(include=['object']).columns:
            le = LabelEncoder()
            X[col] = le.fit_transform(X[col].astype(str))
            self.label_encoders[col] = le
        
        # Encode target for classification
        if y is not None and task_type == "classification":
            if y.dtype == 'object':
                le = LabelEncoder()
                y = le.fit_transform(y)
                self.label_encoders['target'] = le
        
        # Scale features
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)
        self.scalers['features'] = scaler
        
        return pd.DataFrame(X_scaled, columns=X.columns), y
    
    def train_model(
        self,
        algorithm_id: str,
        dataset: pd.DataFrame,
        target_col: str = None,
        params: Dict[str, Any] = None,
        test_size: float = 0.2,
        user_id: str = None,
        experiment_name: str = None
    ) -> Dict[str, Any]:
        """
        Train a model and save experiment
        
        Returns:
            Dict with experiment_id, metrics, model_path, etc.
        """
        # Check if algorithm exists
        if algorithm_id not in ALL_MODELS:
            raise ValueError(f"Algorithm '{algorithm_id}' not found")
        
        # Determine task type
        task_type = self._get_task_type(algorithm_id)
        
        # Preprocess data
        X, y = self.preprocess_data(dataset, target_col, task_type)
        
        # Split data (not for clustering)
        if task_type != "clustering":
            X_train, X_test, y_train, y_test = train_test_split(
                X, y, test_size=test_size, random_state=42
            )
        else:
            X_train = X
            X_test = None
            y_train = None
            y_test = None
        
        # Create and train model
        model_creator = ALL_MODELS[algorithm_id]
        model = model_creator(params)
        
        if task_type == "clustering":
            model.fit(X_train)
        else:
            model.fit(X_train, y_train)
        
        # Evaluate model
        metrics = self.evaluate_model(model, X_test, y_test, task_type, X_train)
        
        # Generate experiment ID
        experiment_id = str(uuid.uuid4())
        
        # Save model
        metadata = {
            "algorithm_id": algorithm_id,
            "experiment_name": experiment_name or f"Experiment {experiment_id[:8]}",
            "user_id": user_id,
            "params": params or {},
            "metrics": metrics,
            "task_type": task_type,
            "dataset_shape": dataset.shape,
            "target_col": target_col
        }
        
        model_path = model_registry.save_model(model, experiment_id, metadata)
        
        return {
            "experiment_id": experiment_id,
            "algorithm_id": algorithm_id,
            "metrics": metrics,
            "model_path": model_path,
            "task_type": task_type
        }
    
    def evaluate_model(self, model, X_test, y_test, task_type: str, X_train=None) -> Dict[str, Any]:
        """Evaluate model and return metrics"""
        metrics = {}
        
        if task_type == "classification" and X_test is not None:
            y_pred = model.predict(X_test)
            metrics = {
                "accuracy": float(accuracy_score(y_test, y_pred)),
                "precision": float(precision_score(y_test, y_pred, average='weighted', zero_division=0)),
                "recall": float(recall_score(y_test, y_pred, average='weighted', zero_division=0)),
                "f1_score": float(f1_score(y_test, y_pred, average='weighted', zero_division=0)),
                "confusion_matrix": confusion_matrix(y_test, y_pred).tolist()
            }
        
        elif task_type == "regression" and X_test is not None:
            y_pred = model.predict(X_test)
            metrics = {
                "mse": float(mean_squared_error(y_test, y_pred)),
                "rmse": float(np.sqrt(mean_squared_error(y_test, y_pred))),
                "mae": float(mean_absolute_error(y_test, y_pred)),
                "r2_score": float(r2_score(y_test, y_pred))
            }
        
        elif task_type == "clustering" and X_train is not None:
            labels = model.labels_ if hasattr(model, 'labels_') else model.predict(X_train)
            if len(set(labels)) > 1:
                metrics = {
                    "silhouette_score": float(silhouette_score(X_train, labels)),
                    "n_clusters": int(len(set(labels)))
                }
            else:
                metrics = {"n_clusters": int(len(set(labels)))}
        
        return metrics
    
    def _get_task_type(self, algorithm_id: str) -> str:
        """Determine task type from algorithm ID"""
        if 'classifier' in algorithm_id or 'logistic' in algorithm_id:
            return "classification"
        elif 'regressor' in algorithm_id or 'regression' in algorithm_id:
            return "regression"
        elif any(x in algorithm_id for x in ['kmeans', 'dbscan', 'hierarchical', 'clustering', 'mixture']):
            return "clustering"
        return "classification"  # default

# Global instance
training_service = TrainingService()
