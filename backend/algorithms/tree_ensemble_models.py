"""
Tree and Ensemble Models Module
Contains decision trees, random forests, gradient boosting, and other ensemble methods
"""
from sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor, ExtraTreeClassifier, ExtraTreeRegressor
from sklearn.ensemble import (
    RandomForestClassifier, RandomForestRegressor,
    GradientBoostingClassifier, GradientBoostingRegressor,
    AdaBoostClassifier, AdaBoostRegressor,
    ExtraTreesClassifier, ExtraTreesRegressor,
    BaggingClassifier, BaggingRegressor,
    HistGradientBoostingClassifier, HistGradientBoostingRegressor
)
try:
    import xgboost as xgb
    XGBOOST_AVAILABLE = True
except ImportError:
    XGBOOST_AVAILABLE = False

try:
    import lightgbm as lgb
    LIGHTGBM_AVAILABLE = True
except ImportError:
    LIGHTGBM_AVAILABLE = False

try:
    import catboost as cb
    CATBOOST_AVAILABLE = True
except ImportError:
    CATBOOST_AVAILABLE = False

from sklearn.base import BaseEstimator
from typing import Dict, Any

# ============= DECISION TREE CLASSIFIER =============
def get_decision_tree_classifier_metadata() -> Dict[str, Any]:
    return {
        "id": "decision-tree-classifier",
        "name": "Decision Tree Classifier",
        "category": "Decision Trees & Ensembles",
        "task_type": "classification",
        "difficulty": "Beginner",
        "description": "Tree-based model that splits data based on feature values.",
        "default_params": {"max_depth": 5}
    }

def create_decision_tree_classifier(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {"max_depth": 5}
    return DecisionTreeClassifier(**params)

# ============= DECISION TREE REGRESSOR =============
def get_decision_tree_regressor_metadata() -> Dict[str, Any]:
    return {
        "id": "decision-tree-regressor",
        "name": "Decision Tree Regressor",
        "category": "Decision Trees & Ensembles",
        "task_type": "regression",
        "difficulty": "Beginner",
        "description": "Tree-based regression model.",
        "default_params": {"max_depth": 5}
    }

def create_decision_tree_regressor(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {"max_depth": 5}
    return DecisionTreeRegressor(**params)

# ============= RANDOM FOREST CLASSIFIER =============
def get_random_forest_classifier_metadata() -> Dict[str, Any]:
    return {
        "id": "random-forest-classifier",
        "name": "Random Forest Classifier",
        "category": "Decision Trees & Ensembles",
        "task_type": "classification",
        "difficulty": "Intermediate",
        "description": "Ensemble of decision trees using bagging for robust classification.",
        "default_params": {"n_estimators": 100, "max_depth": 10}
    }

def create_random_forest_classifier(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {"n_estimators": 100, "max_depth": 10}
    return RandomForestClassifier(**params)

# ============= RANDOM FOREST REGRESSOR =============
def get_random_forest_regressor_metadata() -> Dict[str, Any]:
    return {
        "id": "random-forest-regressor",
        "name": "Random Forest Regressor",
        "category": "Decision Trees & Ensembles",
        "task_type": "regression",
        "difficulty": "Intermediate",
        "description": "Ensemble of decision trees for regression tasks.",
        "default_params": {"n_estimators": 100, "max_depth": 10}
    }

def create_random_forest_regressor(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {"n_estimators": 100, "max_depth": 10}
    return RandomForestRegressor(**params)

# ============= GRADIENT BOOSTING CLASSIFIER =============
def get_gradient_boosting_classifier_metadata() -> Dict[str, Any]:
    return {
        "id": "gradient-boosting-classifier",
        "name": "Gradient Boosting Classifier",
        "category": "Decision Trees & Ensembles",
        "task_type": "classification",
        "difficulty": "Advanced",
        "description": "Sequential ensemble that builds trees to correct previous errors.",
        "default_params": {"n_estimators": 100, "learning_rate": 0.1}
    }

def create_gradient_boosting_classifier(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {"n_estimators": 100, "learning_rate": 0.1}
    return GradientBoostingClassifier(**params)

# ============= GRADIENT BOOSTING REGRESSOR =============
def get_gradient_boosting_regressor_metadata() -> Dict[str, Any]:
    return {
        "id": "gradient-boosting-regressor",
        "name": "Gradient Boosting Regressor",
        "category": "Decision Trees & Ensembles",
        "task_type": "regression",
        "difficulty": "Advanced",
        "description": "Gradient boosting for regression tasks.",
        "default_params": {"n_estimators": 100, "learning_rate": 0.1}
    }

def create_gradient_boosting_regressor(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {"n_estimators": 100, "learning_rate": 0.1}
    return GradientBoostingRegressor(**params)

# ============= ADABOOST CLASSIFIER =============
def get_adaboost_classifier_metadata() -> Dict[str, Any]:
    return {
        "id": "adaboost-classifier",
        "name": "AdaBoost Classifier",
        "category": "Decision Trees & Ensembles",
        "task_type": "classification",
        "difficulty": "Intermediate",
        "description": "Adaptive boosting that focuses on misclassified samples.",
        "default_params": {"n_estimators": 50}
    }

def create_adaboost_classifier(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {"n_estimators": 50}
    return AdaBoostClassifier(**params)

# ============= XGBOOST CLASSIFIER =============
def get_xgboost_classifier_metadata() -> Dict[str, Any]:
    return {
        "id": "xgboost-classifier",
        "name": "XGBoost Classifier",
        "category": "Decision Trees & Ensembles",
        "task_type": "classification",
        "difficulty": "Advanced",
        "description": "Extreme gradient boosting with regularization.",
        "default_params": {"n_estimators": 100, "learning_rate": 0.1, "max_depth": 6}
    }

def create_xgboost_classifier(params: Dict[str, Any] = None) -> BaseEstimator:
    if not XGBOOST_AVAILABLE:
        raise ImportError("XGBoost not installed")
    params = params or {"n_estimators": 100, "learning_rate": 0.1, "max_depth": 6}
    return xgb.XGBClassifier(**params)

# ============= LIGHTGBM CLASSIFIER =============
def get_lightgbm_classifier_metadata() -> Dict[str, Any]:
    return {
        "id": "lightgbm-classifier",
        "name": "LightGBM Classifier",
        "category": "Decision Trees & Ensembles",
        "task_type": "classification",
        "difficulty": "Advanced",
        "description": "Fast gradient boosting framework by Microsoft.",
        "default_params": {"n_estimators": 100, "learning_rate": 0.1}
    }

def create_lightgbm_classifier(params: Dict[str, Any] = None) -> BaseEstimator:
    if not LIGHTGBM_AVAILABLE:
        raise ImportError("LightGBM not installed")
    params = params or {"n_estimators": 100, "learning_rate": 0.1}
    return lgb.LGBMClassifier(**params)

# ============= MODEL REGISTRY =============
TREE_ENSEMBLE_MODELS = {
    "decision-tree-classifier": create_decision_tree_classifier,
    "decision-tree-regressor": create_decision_tree_regressor,
    "random-forest-classifier": create_random_forest_classifier,
    "random-forest-regressor": create_random_forest_regressor,
    "gradient-boosting-classifier": create_gradient_boosting_classifier,
    "gradient-boosting-regressor": create_gradient_boosting_regressor,
    "adaboost-classifier": create_adaboost_classifier,
}

if XGBOOST_AVAILABLE:
    TREE_ENSEMBLE_MODELS["xgboost-classifier"] = create_xgboost_classifier

if LIGHTGBM_AVAILABLE:
    TREE_ENSEMBLE_MODELS["lightgbm-classifier"] = create_lightgbm_classifier

TREE_ENSEMBLE_METADATA = {
    "decision-tree-classifier": get_decision_tree_classifier_metadata,
    "decision-tree-regressor": get_decision_tree_regressor_metadata,
    "random-forest-classifier": get_random_forest_classifier_metadata,
    "random-forest-regressor": get_random_forest_regressor_metadata,
    "gradient-boosting-classifier": get_gradient_boosting_classifier_metadata,
    "gradient-boosting-regressor": get_gradient_boosting_regressor_metadata,
    "adaboost-classifier": get_adaboost_classifier_metadata,
    "xgboost-classifier": get_xgboost_classifier_metadata,
    "lightgbm-classifier": get_lightgbm_classifier_metadata,
}
