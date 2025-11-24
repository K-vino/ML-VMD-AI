"""
Enhanced Flask Backend for ML VMD AI
Adds modular algorithm support, model saving/loading, and experiment management
while keeping all existing endpoints working
"""
from flask import Flask, jsonify, request
from flask_cors import CORS
import os
import pandas as pd
import json
from ml_logic import train_model
import google.generativeai as genai

# Import new services
try:
    from services.training_service import training_service
    from storage.model_registry import model_registry
    from algorithms.linear_models import LINEAR_METADATA
    from algorithms.tree_ensemble_models import TREE_ENSEMBLE_METADATA
    from algorithms.clustering_models import CLUSTERING_METADATA
    ENHANCED_MODE = True
except ImportError:
    ENHANCED_MODE = False
    print("Running in basic mode - enhanced features not available")

# Configure Gemini
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "AIzaSyACAdv4Hl5Bqx3uKqwBE8j2RA7MWCWl98k")
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

app = Flask(__name__)
CORS(app)

# ============= EXISTING ENDPOINTS (UNCHANGED) =============

@app.route('/api/chat', methods=['POST'])
def chat_with_ai():
    """Existing chat endpoint"""
    try:
        data = request.json
        message = data.get('message')
        
        if not GEMINI_API_KEY:
            return jsonify({"response": "Gemini API Key not configured on backend."})

        model = genai.GenerativeModel('gemini-2.5-flash-preview-09-2025')
        response = model.generate_content(message)
        return jsonify({"response": response.text})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/algorithms', methods=['GET'])
def get_algorithms():
    """Get all algorithms - Enhanced with modular data if available"""
    if ENHANCED_MODE:
        # Combine metadata from all modules
        all_metadata = {}
        all_metadata.update(LINEAR_METADATA)
        all_metadata.update(TREE_ENSEMBLE_METADATA)
        all_metadata.update(CLUSTERING_METADATA)
        
        algorithms = [meta_func() for meta_func in all_metadata.values()]
        return jsonify(algorithms)
    else:
        # Fallback to basic list
        return jsonify(BASIC_ALGORITHMS)

@app.route('/api/algorithm/<algorithm_id>', methods=['GET'])
def get_algorithm(algorithm_id):
    """Get specific algorithm details"""
    if ENHANCED_MODE:
        all_metadata = {}
        all_metadata.update(LINEAR_METADATA)
        all_metadata.update(TREE_ENSEMBLE_METADATA)
        all_metadata.update(CLUSTERING_METADATA)
        
        if algorithm_id in all_metadata:
            return jsonify(all_metadata[algorithm_id]())
        return jsonify({"error": "Algorithm not found"}), 404
    else:
        algo = next((a for a in BASIC_ALGORITHMS if a["id"] == algorithm_id), None)
        if algo:
            return jsonify(algo)
        return jsonify({"error": "Algorithm not found"}), 404

@app.route('/api/run-experiment', methods=['POST'])
def run_experiment():
    """Existing training endpoint - kept for backward compatibility"""
    try:
        data = request.json
        algorithm_id = data.get('algorithm')
        dataset_name = data.get('dataset')
        params = data.get('params', {})
        custom_csv = data.get('custom_csv')
        target_col = data.get('target_col')

        result = train_model(algorithm_id, dataset_name, params, custom_csv, target_col)
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/upload', methods=['POST'])
def upload_dataset():
    """Upload CSV dataset"""
    try:
        if 'file' not in request.files:
            return jsonify({"error": "No file provided"}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({"error": "No file selected"}), 400
        
        if not file.filename.endswith('.csv'):
            return jsonify({"error": "Only CSV files are supported"}), 400
        
        # Read CSV
        df = pd.read_csv(file)
        
        # Save to temp location
        upload_dir = 'datasets/uploads'
        os.makedirs(upload_dir, exist_ok=True)
        filepath = os.path.join(upload_dir, file.filename)
        df.to_csv(filepath, index=False)
        
        return jsonify({
            "message": "File uploaded successfully",
            "filename": file.filename,
            "shape": df.shape,
            "columns": df.columns.tolist(),
            "preview": df.head().to_dict('records')
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# ============= NEW ENHANCED ENDPOINTS =============

@app.route('/api/experiments/train', methods=['POST'])
def train_experiment():
    """
    Enhanced training endpoint with model saving
    
    Request body:
    {
        "algorithm_id": "random-forest-classifier",
        "dataset": {...} or "dataset_name": "iris",
        "target_col": "target",
        "params": {...},
        "experiment_name": "My Experiment",
        "user_id": "user123"
    }
    """
    if not ENHANCED_MODE:
        return jsonify({"error": "Enhanced mode not available"}), 503
    
    try:
        data = request.json
        algorithm_id = data.get('algorithm_id')
        dataset_data = data.get('dataset')
        dataset_name = data.get('dataset_name')
        target_col = data.get('target_col')
        params = data.get('params', {})
        experiment_name = data.get('experiment_name')
        user_id = data.get('user_id', 'anonymous')
        
        # Load dataset
        if dataset_data:
            df = pd.DataFrame(dataset_data)
        elif dataset_name:
            # Load built-in dataset
            df = load_builtin_dataset(dataset_name)
        else:
            return jsonify({"error": "No dataset provided"}), 400
        
        # Train model
        result = training_service.train_model(
            algorithm_id=algorithm_id,
            dataset=df,
            target_col=target_col,
            params=params,
            user_id=user_id,
            experiment_name=experiment_name
        )
        
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/experiments', methods=['GET'])
def list_experiments():
    """List all experiments"""
    if not ENHANCED_MODE:
        return jsonify({"error": "Enhanced mode not available"}), 503
    
    try:
        user_id = request.args.get('user_id')
        experiments = model_registry.list_experiments(user_id)
        return jsonify(experiments)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/experiments/<experiment_id>', methods=['GET'])
def get_experiment(experiment_id):
    """Get specific experiment details"""
    if not ENHANCED_MODE:
        return jsonify({"error": "Enhanced mode not available"}), 503
    
    try:
        experiment = model_registry.get_experiment(experiment_id)
        if experiment:
            return jsonify(experiment)
        return jsonify({"error": "Experiment not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/experiments/<experiment_id>/predict', methods=['POST'])
def predict_with_experiment(experiment_id):
    """Make predictions using a saved model"""
    if not ENHANCED_MODE:
        return jsonify({"error": "Enhanced mode not available"}), 503
    
    try:
        data = request.json
        input_data = pd.DataFrame(data.get('data', []))
        
        # Load model
        model = model_registry.load_model(experiment_id)
        
        # Make predictions
        predictions = model.predict(input_data)
        
        return jsonify({
            "predictions": predictions.tolist()
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/experiments/<experiment_id>', methods=['DELETE'])
def delete_experiment(experiment_id):
    """Delete an experiment"""
    if not ENHANCED_MODE:
        return jsonify({"error": "Enhanced mode not available"}), 503
    
    try:
        success = model_registry.delete_experiment(experiment_id)
        if success:
            return jsonify({"message": "Experiment deleted successfully"})
        return jsonify({"error": "Experiment not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/datasets', methods=['GET'])
def list_datasets():
    """List available built-in datasets"""
    datasets = [
        {"id": "iris", "name": "Iris Dataset", "type": "classification", "samples": 150},
        {"id": "wine", "name": "Wine Dataset", "type": "classification", "samples": 178},
        {"id": "cancer", "name": "Breast Cancer Dataset", "type": "classification", "samples": 569},
        {"id": "diabetes", "name": "Diabetes Dataset", "type": "regression", "samples": 442},
        {"id": "housing", "name": "California Housing", "type": "regression", "samples": 20640},
    ]
    return jsonify(datasets)

# ============= HELPER FUNCTIONS =============

def load_builtin_dataset(dataset_name: str) -> pd.DataFrame:
    """Load a built-in dataset"""
    from sklearn.datasets import load_iris, load_wine, load_breast_cancer, load_diabetes
    
    if dataset_name == "iris":
        data = load_iris()
    elif dataset_name == "wine":
        data = load_wine()
    elif dataset_name == "cancer":
        data = load_breast_cancer()
    elif dataset_name == "diabetes":
        data = load_diabetes()
    else:
        raise ValueError(f"Unknown dataset: {dataset_name}")
    
    df = pd.DataFrame(data.data, columns=data.feature_names)
    df['target'] = data.target
    return df

# Basic algorithms list (fallback)
BASIC_ALGORITHMS = [
    {
        "id": "linear-regression",
        "name": "Linear Regression",
        "category": "Linear & Statistical Models",
        "type": "Regression",
        "difficulty": "Beginner",
        "description": "Predicts a continuous value based on independent variables."
    },
    {
        "id": "logistic-regression",
        "name": "Logistic Regression",
        "category": "Linear & Statistical Models",
        "type": "Classification",
        "difficulty": "Beginner",
        "description": "Predicts the probability of a categorical dependent variable."
    },
    {
        "id": "random-forest-classifier",
        "name": "Random Forest Classifier",
        "category": "Decision Trees & Ensembles",
        "type": "Classification",
        "difficulty": "Intermediate",
        "description": "Ensemble of decision trees using bagging."
    },
    {
        "id": "kmeans",
        "name": "K-Means Clustering",
        "category": "Clustering",
        "type": "Clustering",
        "difficulty": "Beginner",
        "description": "Partitions data into K distinct clusters."
    }
]

# ============= HEALTH CHECK =============

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "enhanced_mode": ENHANCED_MODE,
        "gemini_configured": bool(GEMINI_API_KEY)
    })

@app.route('/', methods=['GET'])
def home():
    """Root endpoint"""
    return jsonify({
        "message": "ML VMD AI Backend API",
        "version": "2.0",
        "enhanced_mode": ENHANCED_MODE,
        "endpoints": {
            "algorithms": "/api/algorithms",
            "train": "/api/experiments/train",
            "experiments": "/api/experiments",
            "chat": "/api/chat",
            "upload": "/api/upload",
            "health": "/api/health"
        }
    })

if __name__ == '__main__':
    print("=" * 60)
    print("ML VMD AI Backend Server")
    print("=" * 60)
    print(f"Enhanced Mode: {'✅ ENABLED' if ENHANCED_MODE else '❌ DISABLED'}")
    print(f"Gemini AI: {'✅ CONFIGURED' if GEMINI_API_KEY else '❌ NOT CONFIGURED'}")
    print("=" * 60)
    print("Starting server on http://127.0.0.1:5000")
    print("=" * 60)
    app.run(debug=True, port=5000)
