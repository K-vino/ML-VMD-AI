"""
Clustering Algorithms Module
Contains all unsupervised clustering algorithms
"""
from sklearn.cluster import (
    KMeans, MiniBatchKMeans, DBSCAN, OPTICS,
    MeanShift, SpectralClustering, AgglomerativeClustering,
    Birch, AffinityPropagation
)
from sklearn.mixture import GaussianMixture
from sklearn.base import BaseEstimator
from typing import Dict, Any

# ============= K-MEANS =============
def get_kmeans_metadata() -> Dict[str, Any]:
    return {
        "id": "kmeans",
        "name": "K-Means Clustering",
        "category": "Clustering",
        "task_type": "clustering",
        "difficulty": "Beginner",
        "description": "Partitions data into K distinct clusters based on distance to centroids.",
        "default_params": {"n_clusters": 3}
    }

def create_kmeans(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {"n_clusters": 3}
    return KMeans(**params)

# ============= DBSCAN =============
def get_dbscan_metadata() -> Dict[str, Any]:
    return {
        "id": "dbscan",
        "name": "DBSCAN",
        "category": "Clustering",
        "task_type": "clustering",
        "difficulty": "Intermediate",
        "description": "Density-based clustering that finds arbitrary-shaped clusters.",
        "default_params": {"eps": 0.5, "min_samples": 5}
    }

def create_dbscan(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {"eps": 0.5, "min_samples": 5}
    return DBSCAN(**params)

# ============= HIERARCHICAL CLUSTERING =============
def get_hierarchical_metadata() -> Dict[str, Any]:
    return {
        "id": "hierarchical",
        "name": "Hierarchical Clustering",
        "category": "Clustering",
        "task_type": "clustering",
        "difficulty": "Intermediate",
        "description": "Builds a hierarchy of clusters using agglomerative approach.",
        "default_params": {"n_clusters": 3}
    }

def create_hierarchical(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {"n_clusters": 3}
    return AgglomerativeClustering(**params)

# ============= GAUSSIAN MIXTURE =============
def get_gaussian_mixture_metadata() -> Dict[str, Any]:
    return {
        "id": "gaussian-mixture",
        "name": "Gaussian Mixture Model",
        "category": "Clustering",
        "task_type": "clustering",
        "difficulty": "Advanced",
        "description": "Probabilistic model assuming data comes from mixture of Gaussians.",
        "default_params": {"n_components": 3}
    }

def create_gaussian_mixture(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {"n_components": 3}
    return GaussianMixture(**params)

# ============= SPECTRAL CLUSTERING =============
def get_spectral_clustering_metadata() -> Dict[str, Any]:
    return {
        "id": "spectral-clustering",
        "name": "Spectral Clustering",
        "category": "Clustering",
        "task_type": "clustering",
        "difficulty": "Advanced",
        "description": "Uses eigenvalues of similarity matrix for dimensionality reduction before clustering.",
        "default_params": {"n_clusters": 3}
    }

def create_spectral_clustering(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {"n_clusters": 3}
    return SpectralClustering(**params)

# ============= MEAN SHIFT =============
def get_mean_shift_metadata() -> Dict[str, Any]:
    return {
        "id": "mean-shift",
        "name": "Mean Shift",
        "category": "Clustering",
        "task_type": "clustering",
        "difficulty": "Intermediate",
        "description": "Finds clusters by shifting points towards regions of higher density.",
        "default_params": {}
    }

def create_mean_shift(params: Dict[str, Any] = None) -> BaseEstimator:
    params = params or {}
    return MeanShift(**params)

# ============= MODEL REGISTRY =============
CLUSTERING_MODELS = {
    "kmeans": create_kmeans,
    "dbscan": create_dbscan,
    "hierarchical": create_hierarchical,
    "gaussian-mixture": create_gaussian_mixture,
    "spectral-clustering": create_spectral_clustering,
    "mean-shift": create_mean_shift,
}

CLUSTERING_METADATA = {
    "kmeans": get_kmeans_metadata,
    "dbscan": get_dbscan_metadata,
    "hierarchical": get_hierarchical_metadata,
    "gaussian-mixture": get_gaussian_mixture_metadata,
    "spectral-clustering": get_spectral_clustering_metadata,
    "mean-shift": get_mean_shift_metadata,
}
