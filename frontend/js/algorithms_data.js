const algorithmsData = [
    // CATEGORY 1 — LINEAR & STATISTICAL MODELS
    {
        id: "linear-regression",
        name: "Linear Regression",
        category: "Linear & Statistical Models",
        type: "Regression",
        difficulty: "Beginner",
        description: "Predicts a continuous value based on independent variables.",
        parameters: [
            { name: "fit_intercept", type: "boolean", default: true, label: "Fit Intercept" }
        ]
    },
    {
        id: "ridge-regression",
        name: "Ridge Regression",
        category: "Linear & Statistical Models",
        type: "Regression",
        difficulty: "Intermediate",
        description: "Linear regression with L2 regularization to prevent overfitting.",
        parameters: [
            { name: "alpha", type: "number", default: 1.0, label: "Alpha (Regularization)" },
            { name: "solver", type: "select", options: ["auto", "svd", "cholesky", "lsqr", "sparse_cg", "sag", "saga"], default: "auto", label: "Solver" }
        ]
    },
    { id: "lasso-regression", name: "Lasso Regression", category: "Linear & Statistical Models", type: "Regression", difficulty: "Intermediate", description: "Linear regression with L1 regularization, useful for feature selection." },
    { id: "elastic-net", name: "Elastic Net", category: "Linear & Statistical Models", type: "Regression", difficulty: "Intermediate", description: "Combines L1 and L2 regularization." },
    { id: "bayesian-ridge", name: "Bayesian Ridge Regression", category: "Linear & Statistical Models", type: "Regression", difficulty: "Advanced", description: "Probabilistic approach to linear regression." },
    { id: "lars", name: "LARS", category: "Linear & Statistical Models", type: "Regression", difficulty: "Advanced", description: "Least Angle Regression, efficient for high-dimensional data." },
    { id: "lasso-lars", name: "LASSO LARS", category: "Linear & Statistical Models", type: "Regression", difficulty: "Advanced", description: "LARS algorithm applied to Lasso model." },
    { id: "omp", name: "Orthogonal Matching Pursuit", category: "Linear & Statistical Models", type: "Regression", difficulty: "Advanced", description: "Sparse approximation algorithm." },
    { id: "sgd-regressor", name: "SGD Regressor", category: "Linear & Statistical Models", type: "Regression", difficulty: "Intermediate", description: "Linear model fitted by minimizing a regularized empirical loss with SGD." },
    { id: "passive-aggressive-regressor", name: "Passive Aggressive Regressor", category: "Linear & Statistical Models", type: "Regression", difficulty: "Advanced", description: "Online learning algorithm for regression." },
    { id: "huber-regression", name: "Robust Regression (Huber)", category: "Linear & Statistical Models", type: "Regression", difficulty: "Intermediate", description: "Linear regression model that is robust to outliers." },
    { id: "theil-sen", name: "Theil-Sen Estimator", category: "Linear & Statistical Models", type: "Regression", difficulty: "Advanced", description: "Robust regression using median slopes." },
    { id: "poisson-regression", name: "Poisson Regression", category: "Linear & Statistical Models", type: "Regression", difficulty: "Advanced", description: "Model for count data." },
    { id: "quantile-regression", name: "Quantile Regression", category: "Linear & Statistical Models", type: "Regression", difficulty: "Advanced", description: "Estimates the conditional quantiles of the response variable." },
    { id: "logistic-regression", name: "Logistic Regression", category: "Linear & Statistical Models", type: "Classification", difficulty: "Beginner", description: "Predicts the probability of a categorical dependent variable." },
    { id: "probit-regression", name: "Probit Regression", category: "Linear & Statistical Models", type: "Regression", difficulty: "Advanced", description: "Regression where the dependent variable can take only two values." },
    { id: "tobit-regression", name: "Tobit Regression", category: "Linear & Statistical Models", type: "Regression", difficulty: "Advanced", description: "Regression model for censored data." },
    { id: "ordinal-regression", name: "Ordinal Regression", category: "Linear & Statistical Models", type: "Regression", difficulty: "Advanced", description: "Used for predicting an ordinal variable." },
    { id: "polynomial-regression", name: "Polynomial Regression", category: "Linear & Statistical Models", type: "Regression", difficulty: "Intermediate", description: "Models the relationship as an nth degree polynomial." },
    { id: "glm", name: "Generalized Linear Models", category: "Linear & Statistical Models", type: "Regression", difficulty: "Advanced", description: "Flexible generalization of ordinary linear regression." },

    // CATEGORY 2 — DECISION TREES & ENSEMBLES
    { id: "decision-tree-classifier", name: "Decision Tree Classifier", category: "Decision Trees & Ensembles", type: "Classification", difficulty: "Beginner", description: "Splits data into branches to make predictions." },
    { id: "decision-tree-regressor", name: "Decision Tree Regressor", category: "Decision Trees & Ensembles", type: "Regression", difficulty: "Beginner", description: "Regression based on decision rules." },
    {
        id: "random-forest-classifier",
        name: "Random Forest Classifier",
        category: "Decision Trees & Ensembles",
        type: "Classification",
        difficulty: "Intermediate",
        description: "Ensemble of decision trees for classification.",
        parameters: [
            { name: "n_estimators", type: "number", default: 100, label: "Number of Trees" },
            { name: "max_depth", type: "number", default: null, label: "Max Depth (leave empty for none)" },
            { name: "criterion", type: "select", options: ["gini", "entropy", "log_loss"], default: "gini", label: "Criterion" }
        ]
    },
    { id: "random-forest-regressor", name: "Random Forest Regressor", category: "Decision Trees & Ensembles", type: "Regression", difficulty: "Intermediate", description: "Ensemble of decision trees for regression." },
    { id: "extra-trees-classifier", name: "Extra Trees Classifier", category: "Decision Trees & Ensembles", type: "Classification", difficulty: "Intermediate", description: "Extremely Randomized Trees classifier." },
    { id: "extra-trees-regressor", name: "Extra Trees Regressor", category: "Decision Trees & Ensembles", type: "Regression", difficulty: "Intermediate", description: "Extremely Randomized Trees regressor." },
    { id: "gradient-boosting-classifier", name: "Gradient Boosting Classifier", category: "Decision Trees & Ensembles", type: "Classification", difficulty: "Advanced", description: "Boosting technique for classification." },
    { id: "gradient-boosting-regressor", name: "Gradient Boosting Regressor", category: "Decision Trees & Ensembles", type: "Regression", difficulty: "Advanced", description: "Boosting technique for regression." },
    { id: "adaboost-classifier", name: "AdaBoost Classifier", category: "Decision Trees & Ensembles", type: "Classification", difficulty: "Intermediate", description: "Adaptive Boosting classifier." },
    { id: "adaboost-regressor", name: "AdaBoost Regressor", category: "Decision Trees & Ensembles", type: "Regression", difficulty: "Intermediate", description: "Adaptive Boosting regressor." },
    { id: "xgboost-classifier", name: "XGBoost Classifier", category: "Decision Trees & Ensembles", type: "Classification", difficulty: "Advanced", description: "Extreme Gradient Boosting classifier." },
    { id: "xgboost-regressor", name: "XGBoost Regressor", category: "Decision Trees & Ensembles", type: "Regression", difficulty: "Advanced", description: "Extreme Gradient Boosting regressor." },
    { id: "lightgbm-classifier", name: "LightGBM Classifier", category: "Decision Trees & Ensembles", type: "Classification", difficulty: "Advanced", description: "Light Gradient Boosting Machine." },
    { id: "lightgbm-regressor", name: "LightGBM Regressor", category: "Decision Trees & Ensembles", type: "Regression", difficulty: "Advanced", description: "Light Gradient Boosting Machine." },
    { id: "catboost-classifier", name: "CatBoost Classifier", category: "Decision Trees & Ensembles", type: "Classification", difficulty: "Advanced", description: "Gradient boosting on decision trees with categorical support." },
    { id: "catboost-regressor", name: "CatBoost Regressor", category: "Decision Trees & Ensembles", type: "Regression", difficulty: "Advanced", description: "Gradient boosting on decision trees with categorical support." },
    { id: "hist-gradient-boosting", name: "Histogram-Based Gradient Boosting", category: "Decision Trees & Ensembles", type: "Classification", difficulty: "Advanced", description: "Fast gradient boosting for large datasets." },
    { id: "isolation-forest", name: "Isolation Forest", category: "Decision Trees & Ensembles", type: "Anomaly Detection", difficulty: "Intermediate", description: "Isolates observations by randomly selecting a feature and split value." },
    { id: "rotation-forest", name: "Rotation Forest", category: "Decision Trees & Ensembles", type: "Classification", difficulty: "Advanced", description: "Ensemble based on feature extraction." },
    { id: "stacking-ensemble", name: "Stacking Ensemble", category: "Decision Trees & Ensembles", type: "Ensemble", difficulty: "Advanced", description: "Combines multiple classification or regression models." },

    // CATEGORY 3 — NEIGHBOR-BASED MODELS
    {
        id: "knn-classifier",
        name: "k-Nearest Neighbors Classifier",
        category: "Neighbor-Based Models",
        type: "Classification",
        difficulty: "Beginner",
        description: "Classifies based on majority vote of neighbors.",
        parameters: [
            { name: "n_neighbors", type: "number", default: 5, label: "Number of Neighbors" },
            { name: "weights", type: "select", options: ["uniform", "distance"], default: "uniform", label: "Weights" },
            { name: "algorithm", type: "select", options: ["auto", "ball_tree", "kd_tree", "brute"], default: "auto", label: "Algorithm" }
        ]
    },
    { id: "knn-regressor", name: "k-Nearest Neighbors Regressor", category: "Neighbor-Based Models", type: "Regression", difficulty: "Beginner", description: "Predicts based on average of neighbors." },
    { id: "radius-neighbors", name: "KNN Radius Neighbors", category: "Neighbor-Based Models", type: "Classification", difficulty: "Intermediate", description: "Classification based on neighbors within a fixed radius." },
    { id: "nearest-centroid", name: "Nearest Centroid Classifier", category: "Neighbor-Based Models", type: "Classification", difficulty: "Beginner", description: "Assigns observation to the class of the nearest centroid." },
    { id: "ball-tree", name: "Ball Tree", category: "Neighbor-Based Models", type: "Structure", difficulty: "Advanced", description: "Data structure for organizing points in multi-dimensional space." },
    { id: "kd-tree", name: "KD Tree", category: "Neighbor-Based Models", type: "Structure", difficulty: "Advanced", description: "Space-partitioning data structure." },
    { id: "lof", name: "Local Outlier Factor", category: "Neighbor-Based Models", type: "Anomaly Detection", difficulty: "Intermediate", description: "Unsupervised outlier detection." },
    { id: "k-medians", name: "K-Medians Algorithm", category: "Neighbor-Based Models", type: "Clustering", difficulty: "Intermediate", description: "Variation of K-Means using medians." },

    // CATEGORY 4 — SUPPORT VECTOR MACHINES (SVM)
    {
        id: "svc",
        name: "SVM Classifier (SVC)",
        category: "Support Vector Machines",
        type: "Classification",
        difficulty: "Intermediate",
        description: "C-Support Vector Classification.",
        parameters: [
            { name: "C", type: "number", default: 1.0, label: "Regularization (C)" },
            { name: "kernel", type: "select", options: ["linear", "poly", "rbf", "sigmoid"], default: "rbf", label: "Kernel" },
            { name: "gamma", type: "select", options: ["scale", "auto"], default: "scale", label: "Gamma" }
        ]
    },
    { id: "linear-svc", name: "Linear SVC", category: "Support Vector Machines", type: "Classification", difficulty: "Intermediate", description: "Linear Support Vector Classification." },
    { id: "nu-svc", name: "Nu-SVC", category: "Support Vector Machines", type: "Classification", difficulty: "Advanced", description: "Nu-Support Vector Classification." },
    { id: "svr", name: "SVM Regressor (SVR)", category: "Support Vector Machines", type: "Regression", difficulty: "Intermediate", description: "Epsilon-Support Vector Regression." },
    { id: "nu-svr", name: "Nu-SVR", category: "Support Vector Machines", type: "Regression", difficulty: "Advanced", description: "Nu-Support Vector Regression." },
    { id: "one-class-svm", name: "One-Class SVM", category: "Support Vector Machines", type: "Anomaly Detection", difficulty: "Advanced", description: "Unsupervised Outlier Detection." },

    // CATEGORY 5 — BAYESIAN MODELS
    { id: "gaussian-nb", name: "Gaussian Naive Bayes", category: "Bayesian Models", type: "Classification", difficulty: "Beginner", description: "Naive Bayes for continuous data." },
    { id: "bernoulli-nb", name: "Bernoulli Naive Bayes", category: "Bayesian Models", type: "Classification", difficulty: "Beginner", description: "Naive Bayes for binary/boolean features." },
    { id: "multinomial-nb", name: "Multinomial Naive Bayes", category: "Bayesian Models", type: "Classification", difficulty: "Beginner", description: "Naive Bayes for multinomially distributed data." },
    { id: "complement-nb", name: "Complement Naive Bayes", category: "Bayesian Models", type: "Classification", difficulty: "Intermediate", description: "Adaptation of Multinomial NB for imbalanced datasets." },
    { id: "bayesian-belief-networks", name: "Bayesian Belief Networks", category: "Bayesian Models", type: "Probabilistic", difficulty: "Advanced", description: "Probabilistic graphical model." },
    { id: "bayesian-logistic-regression", name: "Bayesian Logistic Regression", category: "Bayesian Models", type: "Classification", difficulty: "Advanced", description: "Logistic regression with Bayesian inference." },
    { id: "bayesian-classifier-combination", name: "Bayesian Classifier Combination", category: "Bayesian Models", type: "Ensemble", difficulty: "Advanced", description: "Combining classifiers using Bayesian methods." },
    { id: "tfidf-nb", name: "Naive Bayes for Text (TF-IDF)", category: "Bayesian Models", type: "Classification", difficulty: "Intermediate", description: "Text classification using NB and TF-IDF." },

    // CATEGORY 6 — CLUSTERING
    {
        id: "kmeans",
        name: "k-Means",
        category: "Clustering",
        type: "Clustering",
        difficulty: "Beginner",
        description: "Partitions data into k clusters.",
        parameters: [
            { name: "n_clusters", type: "number", default: 8, label: "Number of Clusters" },
            { name: "init", type: "select", options: ["k-means++", "random"], default: "k-means++", label: "Initialization" }
        ]
    },
    { id: "k-medoids", name: "k-Medoids", category: "Clustering", type: "Clustering", difficulty: "Intermediate", description: "Similar to K-Means but uses actual data points as centers." },
    { id: "mini-batch-kmeans", name: "Mini-Batch k-Means", category: "Clustering", type: "Clustering", difficulty: "Intermediate", description: "Faster version of K-Means." },
    { id: "hierarchical-clustering", name: "Hierarchical Clustering", category: "Clustering", type: "Clustering", difficulty: "Intermediate", description: "Builds a hierarchy of clusters." },
    { id: "agglomerative-clustering", name: "Agglomerative Clustering", category: "Clustering", type: "Clustering", difficulty: "Intermediate", description: "Bottom-up hierarchical clustering." },
    { id: "divisive-clustering", name: "Divisive Clustering", category: "Clustering", type: "Clustering", difficulty: "Intermediate", description: "Top-down hierarchical clustering." },
    { id: "dbscan", name: "DBSCAN", category: "Clustering", type: "Clustering", difficulty: "Intermediate", description: "Density-based clustering." },
    { id: "optics", name: "OPTICS", category: "Clustering", type: "Clustering", difficulty: "Advanced", description: "Ordering points to identify the clustering structure." },
    { id: "mean-shift", name: "Mean Shift", category: "Clustering", type: "Clustering", difficulty: "Advanced", description: "Centroid-based algorithm updating candidates for centroids." },
    { id: "gmm", name: "Gaussian Mixture Models", category: "Clustering", type: "Clustering", difficulty: "Advanced", description: "Probabilistic model assuming all data points are generated from a mixture of Gaussians." },
    { id: "birch", name: "BIRCH", category: "Clustering", type: "Clustering", difficulty: "Advanced", description: "Balanced Iterative Reducing and Clustering using Hierarchies." },
    { id: "affinity-propagation", name: "Affinity Propagation", category: "Clustering", type: "Clustering", difficulty: "Advanced", description: "Message passing between data points." },
    { id: "spectral-clustering", name: "Spectral Clustering", category: "Clustering", type: "Clustering", difficulty: "Advanced", description: "Uses eigenvalues of a similarity matrix." },
    { id: "fuzzy-c-means", name: "Fuzzy C-Means", category: "Clustering", type: "Clustering", difficulty: "Advanced", description: "Soft clustering where points can belong to multiple clusters." },
    { id: "som", name: "Self-Organizing Maps", category: "Clustering", type: "Neural Network", difficulty: "Advanced", description: "Unsupervised learning to produce a low-dimensional representation." },

    // CATEGORY 7 — DIMENSIONALITY REDUCTION
    {
        id: "pca",
        name: "PCA",
        category: "Dimensionality Reduction",
        type: "Reduction",
        difficulty: "Intermediate",
        description: "Principal Component Analysis.",
        parameters: [
            { name: "n_components", type: "number", default: 2, label: "Number of Components" },
            { name: "svd_solver", type: "select", options: ["auto", "full", "arpack", "randomized"], default: "auto", label: "SVD Solver" }
        ]
    },
    { id: "kernel-pca", name: "Kernel PCA", category: "Dimensionality Reduction", type: "Reduction", difficulty: "Advanced", description: "PCA using kernels." },
    { id: "sparse-pca", name: "Sparse PCA", category: "Dimensionality Reduction", type: "Reduction", difficulty: "Advanced", description: "PCA with sparse loadings." },
    { id: "incremental-pca", name: "Incremental PCA", category: "Dimensionality Reduction", type: "Reduction", difficulty: "Advanced", description: "PCA for large datasets." },
    { id: "tsne", name: "t-SNE", category: "Dimensionality Reduction", type: "Visualization", difficulty: "Advanced", description: "t-Distributed Stochastic Neighbor Embedding." },
    { id: "umap", name: "UMAP", category: "Dimensionality Reduction", type: "Visualization", difficulty: "Advanced", description: "Uniform Manifold Approximation and Projection." },
    { id: "lda", name: "LDA", category: "Dimensionality Reduction", type: "Reduction", difficulty: "Intermediate", description: "Linear Discriminant Analysis." },
    { id: "qda", name: "QDA", category: "Dimensionality Reduction", type: "Reduction", difficulty: "Intermediate", description: "Quadratic Discriminant Analysis." },
    { id: "factor-analysis", name: "Factor Analysis", category: "Dimensionality Reduction", type: "Reduction", difficulty: "Advanced", description: "Describes variability among observed variables." },
    { id: "autoencoders", name: "Autoencoders", category: "Dimensionality Reduction", type: "Neural Network", difficulty: "Advanced", description: "Neural network for learning efficient codings." },

    // CATEGORY 8 — NEURAL NETWORKS (DEEP LEARNING)
    { id: "perceptron", name: "Perceptron", category: "Neural Networks", type: "Classification", difficulty: "Beginner", description: "Simplest feedforward neural network." },
    { id: "mlp-classifier", name: "MLP Classifier", category: "Neural Networks", type: "Classification", difficulty: "Intermediate", description: "Multi-layer Perceptron classifier." },
    { id: "mlp-regressor", name: "MLP Regressor", category: "Neural Networks", type: "Regression", difficulty: "Intermediate", description: "Multi-layer Perceptron regressor." },
    { id: "cnn", name: "CNN", category: "Neural Networks", type: "Deep Learning", difficulty: "Advanced", description: "Convolutional Neural Network." },
    { id: "rnn", name: "RNN", category: "Neural Networks", type: "Deep Learning", difficulty: "Advanced", description: "Recurrent Neural Network." },
    { id: "lstm", name: "LSTM", category: "Neural Networks", type: "Deep Learning", difficulty: "Advanced", description: "Long Short-Term Memory." },
    { id: "gru", name: "GRU", category: "Neural Networks", type: "Deep Learning", difficulty: "Advanced", description: "Gated Recurrent Unit." },
    { id: "transformer-encoder", name: "Transformer Encoder", category: "Neural Networks", type: "Deep Learning", difficulty: "Advanced", description: "Encoder part of Transformer architecture." },
    { id: "transformer-decoder", name: "Transformer Decoder", category: "Neural Networks", type: "Deep Learning", difficulty: "Advanced", description: "Decoder part of Transformer architecture." },
    { id: "gan", name: "GAN", category: "Neural Networks", type: "Generative", difficulty: "Advanced", description: "Generative Adversarial Network." },
    { id: "vae", name: "VAE", category: "Neural Networks", type: "Generative", difficulty: "Advanced", description: "Variational Autoencoder." },
    { id: "attention", name: "Attention Networks", category: "Neural Networks", type: "Deep Learning", difficulty: "Advanced", description: "Networks using attention mechanisms." },

    // CATEGORY 9 — REINFORCEMENT LEARNING
    { id: "q-learning", name: "Q-Learning", category: "Reinforcement Learning", type: "RL", difficulty: "Intermediate", description: "Model-free reinforcement learning algorithm." },
    { id: "sarsa", name: "SARSA", category: "Reinforcement Learning", type: "RL", difficulty: "Intermediate", description: "State-Action-Reward-State-Action." },
    { id: "dqn", name: "Deep Q-Network (DQN)", category: "Reinforcement Learning", type: "RL", difficulty: "Advanced", description: "Q-learning with deep neural networks." },
    { id: "double-dqn", name: "Double DQN", category: "Reinforcement Learning", type: "RL", difficulty: "Advanced", description: "Reduces overestimation of action values." },
    { id: "dueling-dqn", name: "Dueling DQN", category: "Reinforcement Learning", type: "RL", difficulty: "Advanced", description: "Separates value and advantage streams." },
    { id: "policy-gradient", name: "Policy Gradient", category: "Reinforcement Learning", type: "RL", difficulty: "Advanced", description: "Optimizes policy directly." },
    { id: "actor-critic", name: "Actor-Critic", category: "Reinforcement Learning", type: "RL", difficulty: "Advanced", description: "Combines value-based and policy-based methods." },
    { id: "ppo", name: "PPO", category: "Reinforcement Learning", type: "RL", difficulty: "Advanced", description: "Proximal Policy Optimization." },
    { id: "a3c", name: "A3C", category: "Reinforcement Learning", type: "RL", difficulty: "Advanced", description: "Asynchronous Advantage Actor-Critic." },
    { id: "multi-arm-bandit", name: "Multi-Arm Bandit", category: "Reinforcement Learning", type: "RL", difficulty: "Intermediate", description: "Problem of resource allocation." },

    // CATEGORY 10 — TIME SERIES MODELS
    { id: "ar", name: "AR", category: "Time Series Models", type: "Time Series", difficulty: "Intermediate", description: "AutoRegressive model." },
    { id: "ma", name: "MA", category: "Time Series Models", type: "Time Series", difficulty: "Intermediate", description: "Moving Average model." },
    { id: "arma", name: "ARMA", category: "Time Series Models", type: "Time Series", difficulty: "Intermediate", description: "AutoRegressive Moving Average." },
    { id: "arima", name: "ARIMA", category: "Time Series Models", type: "Time Series", difficulty: "Intermediate", description: "AutoRegressive Integrated Moving Average." },
    { id: "sarima", name: "SARIMA", category: "Time Series Models", type: "Time Series", difficulty: "Advanced", description: "Seasonal ARIMA." },
    { id: "sarimax", name: "SARIMAX", category: "Time Series Models", type: "Time Series", difficulty: "Advanced", description: "SARIMA with eXogenous variables." },
    { id: "var", name: "VAR", category: "Time Series Models", type: "Time Series", difficulty: "Advanced", description: "Vector AutoRegression." },
    { id: "holt-winters", name: "Holt Winters", category: "Time Series Models", type: "Time Series", difficulty: "Intermediate", description: "Exponential Smoothing." },
    { id: "prophet", name: "Prophet", category: "Time Series Models", type: "Time Series", difficulty: "Intermediate", description: "Forecasting procedure by Facebook." },
    { id: "lstm-ts", name: "LSTM for Time Series", category: "Time Series Models", type: "Deep Learning", difficulty: "Advanced", description: "Long Short-Term Memory for sequential data." },

    // CATEGORY 11 — ANOMALY DETECTION
    { id: "ad-isolation-forest", name: "Isolation Forest", category: "Anomaly Detection", type: "Anomaly Detection", difficulty: "Intermediate", description: "Anomaly detection using isolation trees." },
    { id: "ad-one-class-svm", name: "One-Class SVM", category: "Anomaly Detection", type: "Anomaly Detection", difficulty: "Advanced", description: "Anomaly detection using SVM." },
    { id: "elliptic-envelope", name: "Elliptic Envelope", category: "Anomaly Detection", type: "Anomaly Detection", difficulty: "Intermediate", description: "Robust covariance estimation." },
    { id: "ad-lof", name: "Local Outlier Factor", category: "Anomaly Detection", type: "Anomaly Detection", difficulty: "Intermediate", description: "Density-based anomaly detection." },
    { id: "autoencoder-ad", name: "Autoencoder AD", category: "Anomaly Detection", type: "Deep Learning", difficulty: "Advanced", description: "Reconstruction error based detection." },
    { id: "pca-ad", name: "PCA-Based Outlier Detection", category: "Anomaly Detection", type: "Reduction", difficulty: "Intermediate", description: "Reconstruction error using PCA." },

    // CATEGORY 12 — NATURAL LANGUAGE PROCESSING
    { id: "bow", name: "Bag-of-Words", category: "NLP", type: "NLP", difficulty: "Beginner", description: "Simple text representation." },
    { id: "tfidf", name: "TF-IDF", category: "NLP", type: "NLP", difficulty: "Beginner", description: "Term Frequency-Inverse Document Frequency." },
    { id: "word2vec", name: "Word2Vec", category: "NLP", type: "NLP", difficulty: "Intermediate", description: "Word embeddings." },
    { id: "glove", name: "GloVe", category: "NLP", type: "NLP", difficulty: "Intermediate", description: "Global Vectors for Word Representation." },
    { id: "text-cnn", name: "Text CNN", category: "NLP", type: "Deep Learning", difficulty: "Advanced", description: "CNN for text classification." },
    { id: "text-rnn", name: "Text RNN", category: "NLP", type: "Deep Learning", difficulty: "Advanced", description: "RNN for text processing." },
    { id: "bilstm", name: "BiLSTM", category: "NLP", type: "Deep Learning", difficulty: "Advanced", description: "Bidirectional LSTM." },
    { id: "transformer-nlp", name: "Transformer Models", category: "NLP", type: "Deep Learning", difficulty: "Advanced", description: "Attention-based models." },
    { id: "bert", name: "BERT", category: "NLP", type: "Deep Learning", difficulty: "Advanced", description: "Bidirectional Encoder Representations from Transformers." },
    { id: "gpt", name: "GPT", category: "NLP", type: "Deep Learning", difficulty: "Advanced", description: "Generative Pre-trained Transformer." },

    // CATEGORY 13 — RECOMMENDER SYSTEMS
    { id: "user-cf", name: "User-Based CF", category: "Recommender Systems", type: "Collaborative Filtering", difficulty: "Intermediate", description: "Recommendations based on similar users." },
    { id: "item-cf", name: "Item-Based CF", category: "Recommender Systems", type: "Collaborative Filtering", difficulty: "Intermediate", description: "Recommendations based on similar items." },
    { id: "content-based", name: "Content-Based Filtering", category: "Recommender Systems", type: "Content-Based", difficulty: "Intermediate", description: "Recommendations based on item features." },
    { id: "matrix-factorization", name: "Matrix Factorization", category: "Recommender Systems", type: "Collaborative Filtering", difficulty: "Advanced", description: "Decomposing the user-item interaction matrix." },
    { id: "svd-rec", name: "SVD for Recommendations", category: "Recommender Systems", type: "Collaborative Filtering", difficulty: "Advanced", description: "Singular Value Decomposition." },

    // CATEGORY 14 — OPTIMIZATION ALGORITHMS
    { id: "gradient-descent", name: "Gradient Descent", category: "Optimization", type: "Optimization", difficulty: "Beginner", description: "Iterative optimization algorithm." },
    { id: "sgd", name: "Stochastic Gradient Descent", category: "Optimization", type: "Optimization", difficulty: "Intermediate", description: "Gradient descent using single samples." },
    { id: "mini-batch-gd", name: "Mini-Batch Gradient Descent", category: "Optimization", type: "Optimization", difficulty: "Intermediate", description: "Gradient descent using batches." },
    { id: "momentum", name: "Momentum", category: "Optimization", type: "Optimization", difficulty: "Intermediate", description: "Accelerates SGD." },
    { id: "nesterov", name: "Nesterov", category: "Optimization", type: "Optimization", difficulty: "Advanced", description: "Nesterov Accelerated Gradient." },
    { id: "adam", name: "ADAM", category: "Optimization", type: "Optimization", difficulty: "Advanced", description: "Adaptive Moment Estimation." },
    { id: "rmsprop", name: "RMSprop", category: "Optimization", type: "Optimization", difficulty: "Advanced", description: "Root Mean Square Propagation." },
    { id: "adagrad", name: "AdaGrad", category: "Optimization", type: "Optimization", difficulty: "Advanced", description: "Adaptive Gradient Algorithm." },
    { id: "adadelta", name: "AdaDelta", category: "Optimization", type: "Optimization", difficulty: "Advanced", description: "Extension of AdaGrad." },
    { id: "genetic-algorithm", name: "Genetic Algorithm", category: "Optimization", type: "Evolutionary", difficulty: "Advanced", description: "Search heuristic inspired by natural selection." }
];

// Export for use in other files if needed, or just global
window.algorithmsData = algorithmsData;
