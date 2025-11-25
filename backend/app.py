from flask import Flask, jsonify, request
from flask_cors import CORS
import os
import pandas as pd
from ml_logic import train_model
import google.generativeai as genai

# Configure Gemini
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

app = Flask(__name__)
CORS(app)

@app.route('/api/chat', methods=['POST'])
def chat_with_ai():
    try:
        data = request.json
        message = data.get('message')
        
        if not GEMINI_API_KEY:
            return jsonify({"response": "Gemini API Key not configured on backend."})

        model = genai.GenerativeModel('gemini-pro')
        response = model.generate_content(message)
        return jsonify({"response": response.text})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Placeholder for algorithms data (expanded)
ALGORITHMS = [
    {
        "id": "linear-regression",
        "name": "Linear Regression",
        "type": "Regression",
        "difficulty": "Beginner",
        "description": "Predicts a continuous value based on independent variables.",
        "params": [
            {"name": "Fit Intercept", "id": "fit_intercept", "type": "boolean", "default": True}
        ]
    },
    {
        "id": "logistic-regression",
        "name": "Logistic Regression",
        "type": "Classification",
        "difficulty": "Beginner",
        "description": "Predicts the probability of a categorical dependent variable.",
        "params": [
            {"name": "C (Inverse Regularization)", "id": "C", "type": "number", "default": 1.0, "step": 0.1},
            {"name": "Max Iterations", "id": "max_iter", "type": "number", "default": 100}
        ]
    },
    {
        "id": "knn",
        "name": "K-Nearest Neighbors",
        "type": "Classification",
        "difficulty": "Beginner",
        "description": "Classifies a data point based on how its neighbors are classified.",
        "params": [
            {"name": "n_neighbors", "id": "n_neighbors", "type": "number", "default": 5, "min": 1, "max": 20}
        ]
    },
    {
        "id": "svm",
        "name": "Support Vector Machine",
        "type": "Classification",
        "difficulty": "Intermediate",
        "description": "Finds a hyperplane that best separates the data into classes.",
        "params": [
            {"name": "C", "id": "C", "type": "number", "default": 1.0},
            {"name": "Kernel", "id": "kernel", "type": "select", "options": ["linear", "rbf", "poly"], "default": "rbf"}
        ]
    },
    {
        "id": "decision-tree",
        "name": "Decision Tree",
        "type": "Classification/Regression",
        "difficulty": "Intermediate",
        "description": "Splits data into branches to make predictions.",
        "params": [
            {"name": "Max Depth", "id": "max_depth", "type": "number", "default": 5, "min": 1, "max": 20}
        ]
    },
    {
        "id": "random-forest",
        "name": "Random Forest",
        "type": "Classification/Regression",
        "difficulty": "Intermediate",
        "description": "An ensemble of decision trees for better accuracy.",
        "params": [
            {"name": "n_estimators", "id": "n_estimators", "type": "number", "default": 100, "min": 10, "max": 500}
        ]
    },
    {
        "id": "kmeans",
        "name": "K-Means Clustering",
        "type": "Clustering",
        "difficulty": "Beginner",
        "description": "Partitions data into k distinct clusters.",
        "params": [
            {"name": "n_clusters", "id": "n_clusters", "type": "number", "default": 3, "min": 2, "max": 10}
        ]
    }
]

@app.route('/api/algorithms', methods=['GET'])
def get_algorithms():
    return jsonify(ALGORITHMS)

@app.route('/api/algorithm/<string:algo_id>', methods=['GET'])
def get_algorithm_details(algo_id):
    algo = next((item for item in ALGORITHMS if item["id"] == algo_id), None)
    if algo:
        return jsonify(algo)
    return jsonify({"error": "Algorithm not found"}), 404

@app.route('/api/hyperparams/<string:algo_id>', methods=['GET'])
def get_hyperparams(algo_id):
    algo = next((item for item in ALGORITHMS if item["id"] == algo_id), None)
    if algo:
        return jsonify(algo.get("params", []))
    return jsonify({"error": "Algorithm not found"}), 404

@app.route('/api/run-experiment', methods=['POST'])
def run_experiment():
    try:
        data = request.json
        algo_id = data.get('algorithm')
        dataset = data.get('dataset')
        params = data.get('params', {})
        custom_csv = data.get('custom_csv') # Raw CSV string from frontend
        target_col = data.get('target_col')

        # Clean params (convert types if necessary)
        # For simplicity, we assume frontend sends correct types or we cast them here
        
        result = train_model(algo_id, dataset, params, custom_csv, target_col)
        return jsonify(result)
    except Exception as e:
        print(f"Training Error: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/upload', methods=['POST'])
def upload_dataset():
    if 'file' not in request.files:
        return jsonify({"error": "No file part"}), 400
    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400
    
    if file:
        try:
            df = pd.read_csv(file)
            columns = df.columns.tolist()
            preview = df.head(10).to_dict(orient='records')
            
            # Return CSV content to frontend so it can be sent back during training
            # In a production app, we would save this to a temp file or S3
            csv_content = df.to_csv(index=False)
            
            return jsonify({
                "columns": columns,
                "preview": preview,
                "csv_content": csv_content,
                "filename": file.filename
            })
        except Exception as e:
            return jsonify({"error": str(e)}), 500

import json

@app.route('/api/quizzes/<string:algo_id>', methods=['GET'])
def get_quiz(algo_id):
    try:
        with open('quizzes.json', 'r') as f:
            quizzes = json.load(f)
        
        quiz = next((q for q in quizzes if q['algorithm_id'] == algo_id), None)
        if quiz:
            return jsonify(quiz)
        return jsonify({"error": "Quiz not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/')
def home():
    return "ML Learning Platform Backend is Running!"

if __name__ == '__main__':
    app.run(debug=True, port=5000)
