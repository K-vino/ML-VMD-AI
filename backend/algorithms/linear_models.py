"""
Linear Models Module
Contains all linear and statistical regression/classification models
"""
from sklearn.linear_model import (
    LinearRegression, Ridge, Lasso, ElasticNet,
    LogisticRegression, SGDClassifier, SGDRegressor,
    BayesianRidge, ARDRegression, HuberRegressor,
    RANSACRegressor, TheilSenRegressor, PassiveAggressiveClassifier,
    PassiveAggressiveRegressor, Perceptron
)
from sklearn.base import BaseEstimator
from typing import Dict, Any
import pandas as pd
import numpy as np

# ============= LINEAR REGRESSION =============
def get_linear_regression_metadata() -> Dict[str, Any]:
    return {
        "id": "linear-regression",
        "name": "Linear Regression",
        "category": "Linear & Statistical Models",
        "task_type": "regression",
        "difficulty": "Beginner",
        "description": "Predicts continuous values using a linear relationship between features and target.",
        "default_params": {}
    }

def create_linear_regression(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {}
    return LinearRegression(**params)

# ============= RIDGE REGRESSION =============
def get_ridge_regression_metadata() -> Dict[str, Any]:
    return {
        "id": "ridge-regression",
        "name": "Ridge Regression",
        "category": "Linear & Statistical Models",
        "task_type": "regression",
        "difficulty": "Beginner",
        "description": "Linear regression with L2 regularization to prevent overfitting.",
        "default_params": {"alpha": 1.0}
    }

def create_ridge_regression(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {"alpha": 1.0}
    return Ridge(**params)

# ============= LASSO REGRESSION =============
def get_lasso_regression_metadata() -> Dict[str, Any]:
    return {
        "id": "lasso-regression",
        "name": "Lasso Regression",
        "category": "Linear & Statistical Models",
        "task_type": "regression",
        "difficulty": "Beginner",
        "description": "Linear regression with L1 regularization for feature selection.",
        "default_params": {"alpha": 1.0}
    }

def create_lasso_regression(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {"alpha": 1.0}
    return Lasso(**params)

# ============= ELASTIC NET =============
def get_elasticnet_metadata() -> Dict[str, Any]:
    return {
        "id": "elasticnet",
        "name": "ElasticNet Regression",
        "category": "Linear & Statistical Models",
        "task_type": "regression",
        "difficulty": "Intermediate",
        "description": "Combines L1 and L2 regularization for robust regression.",
        "default_params": {"alpha": 1.0, "l1_ratio": 0.5}
    }

def create_elasticnet(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {"alpha": 1.0, "l1_ratio": 0.5}
    return ElasticNet(**params)

# ============= LOGISTIC REGRESSION =============
def get_logistic_regression_metadata() -> Dict[str, Any]:
    return {
        "id": "logistic-regression",
        "name": "Logistic Regression",
        "category": "Linear & Statistical Models",
        "task_type": "classification",
        "difficulty": "Beginner",
        "description": "Binary and multiclass classification using logistic function.",
        "default_params": {"max_iter": 1000, "C": 1.0}
    }

def create_logistic_regression(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {"max_iter": 1000, "C": 1.0}
    return LogisticRegression(**params)

# ============= BAYESIAN RIDGE =============
def get_bayesian_ridge_metadata() -> Dict[str, Any]:
    return {
        "id": "bayesian-ridge",
        "name": "Bayesian Ridge Regression",
        "category": "Linear & Statistical Models",
        "task_type": "regression",
        "difficulty": "Intermediate",
        "description": "Bayesian approach to ridge regression with automatic regularization.",
        "default_params": {}
    }

def create_bayesian_ridge(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {}
    return BayesianRidge(**params)

# ============= SGD CLASSIFIER =============
def get_sgd_classifier_metadata() -> Dict[str, Any]:
    return {
        "id": "sgd-classifier",
        "name": "SGD Classifier",
        "category": "Linear & Statistical Models",
        "task_type": "classification",
        "difficulty": "Intermediate",
        "description": "Linear classifier using stochastic gradient descent.",
        "default_params": {"max_iter": 1000, "tol": 1e-3}
    }

def create_sgd_classifier(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {"max_iter": 1000, "tol": 1e-3}
    return SGDClassifier(**params)

# ============= SGD REGRESSOR =============
def get_sgd_regressor_metadata() -> Dict[str, Any]:
    return {
        "id": "sgd-regressor",
        "name": "SGD Regressor",
        "category": "Linear & Statistical Models",
        "task_type": "regression",
        "difficulty": "Intermediate",
        "description": "Linear regression using stochastic gradient descent.",
        "default_params": {"max_iter": 1000, "tol": 1e-3}
    }

def create_sgd_regressor(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {"max_iter": 1000, "tol": 1e-3}
    return SGDRegressor(**params)

# ============= HUBER REGRESSOR =============
def get_huber_regressor_metadata() -> Dict[str, Any]:
    return {
        "id": "huber-regressor",
        "name": "Huber Regressor",
        "category": "Linear & Statistical Models",
        "task_type": "regression",
        "difficulty": "Intermediate",
        "description": "Robust regression resistant to outliers.",
        "default_params": {"epsilon": 1.35}
    }

def create_huber_regressor(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {"epsilon": 1.35}
    return HuberRegressor(**params)

# ============= MODEL REGISTRY =============
LINEAR_MODELS = {
    "linear-regression": create_linear_regression,
    "ridge-regression": create_ridge_regression,
    "lasso-regression": create_lasso_regression,
    "elasticnet": create_elasticnet,
    "logistic-regression": create_logistic_regression,
    "bayesian-ridge": create_bayesian_ridge,
    "sgd-classifier": create_sgd_classifier,
    "sgd-regressor": create_sgd_regressor,
    "huber-regressor": create_huber_regressor,
}

LINEAR_METADATA = {
    "linear-regression": get_linear_regression_metadata,
    "ridge-regression": get_ridge_regression_metadata,
    "lasso-regression": get_lasso_regression_metadata,
    "elasticnet": get_elasticnet_metadata,
    "logistic-regression": get_logistic_regression_metadata,
    "bayesian-ridge": get_bayesian_ridge_metadata,
    "sgd-classifier": get_sgd_classifier_metadata,
    "sgd-regressor": get_sgd_regressor_metadata,
    "huber-regressor": get_huber_regressor_metadata,
}
