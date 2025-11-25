import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import (
    LinearRegression, Ridge, Lasso, ElasticNet, BayesianRidge, Lars, LassoLars, 
    OrthogonalMatchingPursuit, SGDRegressor, PassiveAggressiveRegressor, HuberRegressor, 
    TheilSenRegressor, PoissonRegressor, QuantileRegressor, LogisticRegression
)
from sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor, ExtraTreeClassifier, ExtraTreeRegressor
from sklearn.ensemble import (
    RandomForestClassifier, RandomForestRegressor, ExtraTreesClassifier, ExtraTreesRegressor,
    GradientBoostingClassifier, GradientBoostingRegressor, AdaBoostClassifier, AdaBoostRegressor,
    HistGradientBoostingClassifier, HistGradientBoostingRegressor, BaggingClassifier, BaggingRegressor,
    VotingClassifier, VotingRegressor, StackingClassifier, StackingRegressor, IsolationForest
)
from sklearn.neighbors import (
    KNeighborsClassifier, KNeighborsRegressor, RadiusNeighborsClassifier, RadiusNeighborsRegressor,
    NearestCentroid, LocalOutlierFactor
)
from sklearn.svm import SVC, SVR, LinearSVC, LinearSVR, NuSVC, NuSVR, OneClassSVM
from sklearn.naive_bayes import GaussianNB, BernoulliNB, MultinomialNB, ComplementNB
from sklearn.cluster import (
    KMeans, MiniBatchKMeans, AgglomerativeClustering, DBSCAN, OPTICS, MeanShift, 
    SpectralClustering, AffinityPropagation, Birch
)
from sklearn.mixture import GaussianMixture
from sklearn.decomposition import PCA, KernelPCA, IncrementalPCA, FactorAnalysis, FastICA, TruncatedSVD
from sklearn.discriminant_analysis import LinearDiscriminantAnalysis, QuadraticDiscriminantAnalysis
from sklearn.manifold import TSNE, Isomap, MDS, LocallyLinearEmbedding
from sklearn.neural_network import MLPClassifier, MLPRegressor, BernoulliRBM
from sklearn.metrics import accuracy_score, f1_score, confusion_matrix, mean_squared_error, r2_score
from sklearn.datasets import load_iris, load_diabetes, load_wine, load_breast_cancer, fetch_california_housing
import io

# Map IDs to Classes
ALGORITHM_MAP = {
    # Linear & Statistical
    'linear-regression': LinearRegression,
    'ridge-regression': Ridge,
    'lasso-regression': Lasso,
    'elastic-net': ElasticNet,
    'bayesian-ridge': BayesianRidge,
    'lars': Lars,
    'lasso-lars': LassoLars,
    'omp': OrthogonalMatchingPursuit,
    'sgd-regressor': SGDRegressor,
    'passive-aggressive-regressor': PassiveAggressiveRegressor,
    'huber-regression': HuberRegressor,
    'theil-sen': TheilSenRegressor,
    'poisson-regression': PoissonRegressor,
    'quantile-regression': QuantileRegressor,
    'logistic-regression': LogisticRegression,
    
    # Decision Trees & Ensembles
    'decision-tree-classifier': DecisionTreeClassifier,
    'decision-tree-regressor': DecisionTreeRegressor,
    'random-forest-classifier': RandomForestClassifier,
    'random-forest-regressor': RandomForestRegressor,
    'extra-trees-classifier': ExtraTreesClassifier,
    'extra-trees-regressor': ExtraTreesRegressor,
    'gradient-boosting-classifier': GradientBoostingClassifier,
    'gradient-boosting-regressor': GradientBoostingRegressor,
    'adaboost-classifier': AdaBoostClassifier,
    'adaboost-regressor': AdaBoostRegressor,
    'hist-gradient-boosting': HistGradientBoostingClassifier, # Default to classifier for ID
    'isolation-forest': IsolationForest,
    
    # Neighbors
    'knn-classifier': KNeighborsClassifier,
    'knn-regressor': KNeighborsRegressor,
    'radius-neighbors': RadiusNeighborsClassifier,
    'nearest-centroid': NearestCentroid,
    'lof': LocalOutlierFactor,
    
    # SVM
    'svc': SVC,
    'linear-svc': LinearSVC,
    'nu-svc': NuSVC,
    'svr': SVR,
    'nu-svr': NuSVR,
    'one-class-svm': OneClassSVM,
    
    # Bayesian
    'gaussian-nb': GaussianNB,
    'bernoulli-nb': BernoulliNB,
    'multinomial-nb': MultinomialNB,
    'complement-nb': ComplementNB,
    
    # Clustering
    'kmeans': KMeans,
    'mini-batch-kmeans': MiniBatchKMeans,
    'hierarchical-clustering': AgglomerativeClustering,
    'agglomerative-clustering': AgglomerativeClustering,
    'dbscan': DBSCAN,
    'optics': OPTICS,
    'mean-shift': MeanShift,
    'gmm': GaussianMixture,
    'birch': Birch,
    'affinity-propagation': AffinityPropagation,
    'spectral-clustering': SpectralClustering,
    
    # Dimensionality Reduction
    'pca': PCA,
    'kernel-pca': KernelPCA,
    'incremental-pca': IncrementalPCA,
    'lda': LinearDiscriminantAnalysis,
    'qda': QuadraticDiscriminantAnalysis,
    'factor-analysis': FactorAnalysis,
    'tsne': TSNE,
    
    # Neural Networks
    'mlp-classifier': MLPClassifier,
    'mlp-regressor': MLPRegressor,
    'perceptron': lambda **kwargs: SGDRegressor(loss='perceptron', **kwargs), # Approx
}

def load_dataset(dataset_name):
    if dataset_name == 'iris':
        data = load_iris(as_frame=True)
        df = data.frame
        target = 'target'
        task_type = 'classification'
    elif dataset_name == 'diabetes':
        data = load_diabetes(as_frame=True)
        df = data.frame
        target = 'target'
        task_type = 'regression'
    elif dataset_name == 'wine':
        data = load_wine(as_frame=True)
        df = data.frame
        target = 'target'
        task_type = 'classification'
    elif dataset_name == 'housing':
        data = fetch_california_housing()
        df = pd.DataFrame(data.data, columns=data.feature_names)
        df['Target'] = data.target
        target = 'Target'
        task_type = 'regression'
    elif dataset_name == 'breast_cancer':
        data = load_breast_cancer(as_frame=True)
        df = data.frame
        target = 'target'
        task_type = 'classification'
    else:
        raise ValueError("Dataset not found")
    
    return df, target, task_type

def train_model(algorithm_id, dataset_name, params, custom_csv=None, target_col=None):
    # Load Data
    if custom_csv:
        df = pd.read_csv(io.StringIO(custom_csv))
        if not target:
            raise ValueError("Target column must be specified for custom datasets.")
        
        if target not in df.columns:
            raise ValueError(f"Target column '{target}' not found in CSV.")

        # Heuristic for task type
        unique_values = df[target].nunique()
        dtype = df[target].dtype
        
        if pd.api.types.is_object_dtype(dtype) or pd.api.types.is_bool_dtype(dtype) or pd.api.types.is_categorical_dtype(dtype):
             task_type = 'classification'
        elif unique_values < 20: # Threshold for categorical numeric
             task_type = 'classification'
        else:
             task_type = 'regression'
    else:
        df, target, task_type = load_dataset(dataset_name)

    X = df.drop(columns=[target])
    y = df[target]

    # Split Data
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    # Select Model
    model_class = ALGORITHM_MAP.get(algorithm_id)
    
    if model_class is None:
        # Fallback for unimplemented models
        # For now, we return a friendly error or a dummy result
        raise ValueError(f"Algorithm '{algorithm_id}' is not yet implemented on the backend.")

    # Instantiate Model
    try:
        model = model_class(**params)
    except Exception as e:
        # Fallback if params are invalid for the model
        print(f"Error evaluating params for {algorithm_id}: {e}")
        model = model_class()

    # Special Handling for Unsupervised / Clustering
    if algorithm_id in ['kmeans', 'mini-batch-kmeans', 'dbscan', 'optics', 'mean-shift', 'gmm', 'birch', 'affinity-propagation', 'spectral-clustering']:
        model.fit(X)
        
        if hasattr(model, 'labels_'):
            labels = model.labels_
        elif hasattr(model, 'predict'):
            labels = model.predict(X)
        else:
            labels = np.zeros(len(X)) # Fallback
            
        return {
            "metrics": {"clusters": len(set(labels))},
            "plot_data": {
                "x": X.iloc[:, 0].tolist(),
                "y": X.iloc[:, 1].tolist(),
                "c": labels.tolist(),
                "type": "scatter"
            }
        }

    # Special Handling for Dimensionality Reduction
    if algorithm_id in ['pca', 'kernel-pca', 'incremental-pca', 'lda', 'qda', 'factor-analysis', 'tsne']:
        X_reduced = model.fit_transform(X) if hasattr(model, 'fit_transform') else model.fit(X).transform(X)
        return {
            "metrics": {"components": X_reduced.shape[1]},
            "plot_data": {
                "x": X_reduced[:, 0].tolist(),
                "y": X_reduced[:, 1].tolist() if X_reduced.shape[1] > 1 else np.zeros(len(X_reduced)).tolist(),
                "c": y.tolist(), # Color by original target
                "type": "scatter"
            }
        }

    # Train Supervised
    model.fit(X_train, y_train)
    y_pred = model.predict(X_test)

    # Evaluate
    metrics = {}
    plot_data = {}

    if task_type == 'classification':
        metrics['accuracy'] = float(accuracy_score(y_test, y_pred))
        metrics['f1'] = float(f1_score(y_test, y_pred, average='weighted'))
        cm = confusion_matrix(y_test, y_pred).tolist()
        metrics['confusion_matrix'] = cm
        
        # Simple scatter plot of first 2 features for viz
        plot_data = {
            "x": X_test.iloc[:, 0].tolist(),
            "y": X_test.iloc[:, 1].tolist(),
            "c": y_pred.tolist(), # Color by predicted class
            "type": "scatter"
        }

    elif task_type == 'regression':
        metrics['mse'] = float(mean_squared_error(y_test, y_pred))
        metrics['r2'] = float(r2_score(y_test, y_pred))
        
        # Scatter plot: Actual vs Predicted
        plot_data = {
            "x": y_test.tolist(),
            "y": y_pred.tolist(),
            "type": "regression_comparison" # Special type for frontend to handle
        }

    return {
        "metrics": metrics,
        "plot_data": plot_data
    }
