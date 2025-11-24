"""
Model Storage and Registry Service
Handles saving, loading, and managing trained models
"""
import joblib
import json
import os
from datetime import datetime
from typing import Dict, Any, Optional
from pathlib import Path

class ModelRegistry:
    def __init__(self, base_path: str = "saved_models"):
        self.base_path = Path(base_path)
        self.base_path.mkdir(exist_ok=True)
        self.metadata_file = self.base_path / "registry.json"
        self._load_registry()
    
    def _load_registry(self):
        """Load the model registry from disk"""
        if self.metadata_file.exists():
            with open(self.metadata_file, 'r') as f:
                self.registry = json.load(f)
        else:
            self.registry = {}
    
    def _save_registry(self):
        """Save the model registry to disk"""
        with open(self.metadata_file, 'w') as f:
            json.dump(self.registry, f, indent=2)
    
    def save_model(self, model, experiment_id: str, metadata: Dict[str, Any]) -> str:
        """
        Save a trained model with metadata
        
        Args:
            model: Trained sklearn model
            experiment_id: Unique experiment identifier
            metadata: Dict containing algorithm_id, dataset, params, metrics, etc.
        
        Returns:
            str: Path to saved model
        """
        model_path = self.base_path / f"{experiment_id}.joblib"
        
        # Save model
        joblib.dump(model, model_path)
        
        # Save metadata
        self.registry[experiment_id] = {
            **metadata,
            "model_path": str(model_path),
            "created_at": datetime.now().isoformat(),
            "experiment_id": experiment_id
        }
        self._save_registry()
        
        return str(model_path)
    
    def load_model(self, experiment_id: str):
        """Load a saved model"""
        if experiment_id not in self.registry:
            raise ValueError(f"Experiment {experiment_id} not found")
        
        model_path = self.registry[experiment_id]["model_path"]
        return joblib.load(model_path)
    
    def get_experiment(self, experiment_id: str) -> Optional[Dict[str, Any]]:
        """Get experiment metadata"""
        return self.registry.get(experiment_id)
    
    def list_experiments(self, user_id: Optional[str] = None) -> list:
        """List all experiments, optionally filtered by user"""
        experiments = list(self.registry.values())
        if user_id:
            experiments = [e for e in experiments if e.get("user_id") == user_id]
        return experiments
    
    def delete_experiment(self, experiment_id: str) -> bool:
        """Delete an experiment and its model"""
        if experiment_id not in self.registry:
            return False
        
        # Delete model file
        model_path = Path(self.registry[experiment_id]["model_path"])
        if model_path.exists():
            model_path.unlink()
        
        # Remove from registry
        del self.registry[experiment_id]
        self._save_registry()
        return True

# Global instance
model_registry = ModelRegistry()
