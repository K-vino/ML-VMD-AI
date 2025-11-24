# ML VMD AI - Machine Learning Learning Platform

🚀 **A comprehensive platform for learning 150+ Machine Learning algorithms with AI-powered assistance**

## 🌟 Features

### Core Functionality
- ✅ **150+ ML Algorithms** across 14 categories
- ✅ **Interactive Playground** for hands-on experimentation
- ✅ **AI Assistant** powered by Google Gemini 2.5 Flash
- ✅ **Progress Tracking** with XP points and badges
- ✅ **Quiz System** for knowledge assessment
- ✅ **Certificate Generation** (PDF/Image download)
- ✅ **Dataset Upload** with AI-powered insights
- ✅ **Mini Projects** for practical application

### Algorithm Categories
1. Linear & Statistical Models
2. Decision Trees & Ensembles
3. Neighbor-Based Models
4. Support Vector Machines
5. Bayesian Models
6. Clustering
7. Dimensionality Reduction
8. Neural Networks
9. Reinforcement Learning
10. Time Series Models
11. Anomaly Detection
12. Natural Language Processing
13. Recommender Systems
14. Optimization Algorithms

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Modern web browser
- Gemini API key (optional for AI features)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/K-vino/ML-VMD-AI.git
cd ML-VMD-AI
```

2. **Install backend dependencies**
```bash
cd backend
pip install -r requirements.txt
```

3. **Set up environment variables**
```bash
# Create .env file
echo "GEMINI_API_KEY=your_api_key_here" > .env
```

4. **Run the backend**
```bash
python app.py
```

5. **Open the frontend**
```bash
cd ../frontend
# Open index.html in your browser
# Or use a local server:
python -m http.server 8000
```

6. **Access the platform**
```
http://localhost:8000
```

## 📁 Project Structure

```
ML-VMD-AI/
├── frontend/
│   ├── index.html              # Home page
│   ├── algorithms.html         # Algorithm catalog
│   ├── playground.html         # Interactive playground
│   ├── dashboard.html          # Progress tracking
│   ├── chatbot.html           # AI assistant
│   ├── certificate.html        # Certificate generator
│   ├── upload.html            # Dataset upload
│   ├── quiz.html              # Quiz system
│   ├── css/
│   │   └── style.css          # Global styles
│   └── js/
│       ├── algorithms_data.js  # 150+ algorithms data
│       ├── playground.js       # Playground logic
│       ├── gemini.js          # AI integration
│       └── main.js            # Global utilities
├── backend/
│   ├── app.py                 # Flask API
│   ├── ml_logic.py            # ML training logic
│   ├── quizzes.json           # Quiz database
│   └── requirements.txt       # Python dependencies
└── README.md
```

## 🎯 Usage

### Learning Algorithms
1. Browse the algorithm catalog
2. Click on any algorithm to learn
3. Read theory, see visualizations
4. Try in the playground
5. Take quizzes to test knowledge

### Interactive Playground
1. Select an algorithm
2. Choose a dataset (built-in or upload custom)
3. Adjust hyperparameters
4. Train the model
5. View metrics and visualizations
6. Get AI explanations

### AI Assistant
1. Open the chatbot page
2. Ask questions about ML concepts
3. Get code explanations
4. Receive dataset recommendations
5. Debug errors

### Progress Tracking
1. Complete algorithms to earn XP
2. Unlock badges and achievements
3. Track your learning streak
4. Generate certificates

## 🛠️ Technologies

### Frontend
- HTML5, CSS3, JavaScript (ES6+)
- Chart.js for analytics
- Plotly.js for visualizations
- html2canvas & jsPDF for certificates

### Backend
- Python 3.8+
- Flask (API framework)
- Scikit-learn (ML library)
- Pandas & NumPy (data processing)
- Google Gemini AI

## 🔑 API Endpoints

```
GET  /api/algorithms           # Get all algorithms
GET  /api/algorithm/<id>       # Get specific algorithm
POST /api/run-experiment       # Train ML model
POST /api/upload              # Upload dataset
GET  /api/quizzes/<algo_id>   # Get quiz
POST /api/chat                # AI chat
```

## 🎨 Features in Detail

### 1. Algorithm Catalog
- Browse 150+ algorithms
- Filter by category
- Search functionality
- Difficulty levels (Beginner/Intermediate/Advanced)

### 2. Interactive Playground
- Real-time model training
- Built-in datasets (Iris, Wine, Cancer, etc.)
- Custom CSV upload
- Hyperparameter tuning
- Live visualizations
- Performance metrics

### 3. AI Assistant
- Powered by Gemini 2.5 Flash
- Explain algorithms
- Debug code
- Dataset insights
- Learning recommendations

### 4. Progress System
- XP points for completion
- Badge achievements
- Learning streaks
- Completion certificates

## 📊 Supported Algorithms

### Regression
- Linear, Ridge, Lasso, ElasticNet
- SVR, Decision Tree, Random Forest
- Gradient Boosting, XGBoost, LightGBM

### Classification
- Logistic Regression, SVM, KNN
- Decision Trees, Random Forest
- Neural Networks, Naive Bayes

### Clustering
- K-Means, DBSCAN, Hierarchical
- GMM, Spectral, Affinity Propagation

### And 100+ more across all categories!

## 🚀 Deployment

### Frontend (Netlify/Vercel)
```bash
# Build: None (static files)
# Publish directory: frontend/
```

### Backend (Render/Railway)
```bash
# Install command
pip install -r requirements.txt

# Start command
python app.py
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**VINO K**
- Data Scientist | AWS Cloud Practitioner | Python Developer
- Email: vk5571859@gmail.com
- Portfolio: [kvino.netlify.app](https://kvino.netlify.app)
- LinkedIn: [linkedin.com/in/vino-k](https://linkedin.com/in/vino-k)
- GitHub: [github.com/K-vino](https://github.com/K-vino)
- YouTube: [@Infotechvmd](https://youtube.com/@Infotechvmd)

## 🙏 Acknowledgments

- Scikit-learn for ML algorithms
- Google Gemini for AI capabilities
- Chart.js and Plotly.js for visualizations
- Font Awesome for icons

## 📧 Contact

For questions or support:
- Email: vk5571859@gmail.com
- Phone: +91 63744 51778
- Location: Salem, Tamil Nadu, India

---

⭐ **Star this repo if you find it helpful!**

Made with ❤️ by VINO K
