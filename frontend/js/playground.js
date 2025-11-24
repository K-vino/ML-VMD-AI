/**
 * ML Playground - Complete Working Version
 * Handles algorithm selection, training, and visualization
 */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const algorithmSelect = document.getElementById('algorithm-select');
    const datasetSelect = document.getElementById('dataset-select');
    const paramsContainer = document.getElementById('params-container');
    const trainBtn = document.getElementById('train-btn');
    const resultsPlaceholder = document.getElementById('results-placeholder');
    const resultsContent = document.getElementById('results-content');
    const metricsGrid = document.getElementById('metrics-grid');
    const aiQuestion = document.getElementById('ai-question');
    const aiAskBtn = document.getElementById('ai-ask-btn');
    const aiResponse = document.getElementById('ai-response');

    let currentAlgorithm = null;
    let currentResults = null;

    // Load algorithms from algorithms_data.js
    function loadAlgorithms() {
        if (!window.algorithmsData) {
            console.error('algorithms_data.js not loaded');
            return;
        }

        const algorithms = window.algorithmsData;
        const categories = {};

        // Group by category
        algorithms.forEach(algo => {
            if (!categories[algo.category]) {
                categories[algo.category] = [];
            }
            categories[algo.category].push(algo);
        });

        // Populate dropdown
        Object.keys(categories).forEach(category => {
            const optgroup = document.createElement('optgroup');
            optgroup.label = category;

            categories[category].forEach(algo => {
                const option = document.createElement('option');
                option.value = algo.id;
                option.textContent = algo.name;
                optgroup.appendChild(option);
            });

            algorithmSelect.appendChild(optgroup);
        });
    }

    // Handle algorithm selection
    algorithmSelect.addEventListener('change', () => {
        const algoId = algorithmSelect.value;

        if (!algoId) {
            paramsContainer.innerHTML = '<p style="text-align: center; opacity: 0.5;">Select an algorithm to see parameters</p>';
            trainBtn.disabled = true;
            currentAlgorithm = null;
            return;
        }

        // Find algorithm
        currentAlgorithm = window.algorithmsData.find(a => a.id === algoId);

        if (!currentAlgorithm) {
            paramsContainer.innerHTML = '<p style="text-align: center; opacity: 0.5;">Algorithm not found</p>';
            return;
        }

        // Render hyperparameters
        renderHyperparameters(currentAlgorithm);
        trainBtn.disabled = false;
    });

    // Render hyperparameters
    function renderHyperparameters(algorithm) {
        paramsContainer.innerHTML = '';

        if (!algorithm.parameters || algorithm.parameters.length === 0) {
            paramsContainer.innerHTML = '<p style="text-align: center; opacity: 0.5;">No hyperparameters to configure</p>';
            return;
        }

        algorithm.parameters.forEach(param => {
            const paramDiv = document.createElement('div');
            paramDiv.className = 'param-item';

            const label = document.createElement('label');
            label.textContent = param.label || param.name;
            paramDiv.appendChild(label);

            let input;

            if (param.type === 'select') {
                input = document.createElement('select');
                input.name = param.id || param.name;

                param.options.forEach(opt => {
                    const option = document.createElement('option');
                    option.value = opt;
                    option.textContent = opt;
                    if (opt === param.default) option.selected = true;
                    input.appendChild(option);
                });
            } else if (param.type === 'boolean') {
                input = document.createElement('select');
                input.name = param.id || param.name;

                const trueOpt = document.createElement('option');
                trueOpt.value = 'true';
                trueOpt.textContent = 'True';
                if (param.default === true) trueOpt.selected = true;

                const falseOpt = document.createElement('option');
                falseOpt.value = 'false';
                falseOpt.textContent = 'False';
                if (param.default === false) falseOpt.selected = true;

                input.appendChild(trueOpt);
                input.appendChild(falseOpt);
            } else if (param.type === 'number') {
                input = document.createElement('input');
                input.type = 'number';
                input.name = param.id || param.name;
                input.value = param.default !== undefined ? param.default : '';
                if (param.min !== undefined) input.min = param.min;
                if (param.max !== undefined) input.max = param.max;
                if (param.step !== undefined) input.step = param.step;
            } else {
                input = document.createElement('input');
                input.type = 'text';
                input.name = param.id || param.name;
                input.value = param.default !== undefined ? param.default : '';
            }

            paramDiv.appendChild(input);
            paramsContainer.appendChild(paramDiv);
        });
    }

    // Get hyperparameter values
    function getHyperparameters() {
        const params = {};
        const inputs = paramsContainer.querySelectorAll('input, select');

        inputs.forEach(input => {
            const name = input.name;
            let value = input.value;

            // Convert types
            if (input.type === 'number') {
                value = parseFloat(value);
            } else if (value === 'true') {
                value = true;
            } else if (value === 'false') {
                value = false;
            }

            params[name] = value;
        });

        return params;
    }

    // Train model
    trainBtn.addEventListener('click', async () => {
        if (!currentAlgorithm) {
            alert('Please select an algorithm first');
            return;
        }

        const dataset = datasetSelect.value;
        const params = getHyperparameters();

        // Show loading
        trainBtn.disabled = true;
        trainBtn.classList.add('loading');
        trainBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Training...';

        try {
            const response = await fetch('http://localhost:5000/api/run-experiment', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    algorithm: currentAlgorithm.id,
                    dataset: dataset,
                    params: params
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            currentResults = result;

            // Display results
            displayResults(result);

        } catch (error) {
            console.error('Training error:', error);
            alert('Error training model: ' + error.message);
        } finally {
            trainBtn.disabled = false;
            trainBtn.classList.remove('loading');
            trainBtn.innerHTML = '<i class="fas fa-play"></i> Train Model';
        }
    });

    // Display results
    function displayResults(result) {
        // Hide placeholder, show results
        resultsPlaceholder.style.display = 'none';
        resultsContent.style.display = 'block';

        // Display metrics
        displayMetrics(result.metrics);

        // Display plots
        displayPlots(result.plot_data);
    }

    // Display metrics
    function displayMetrics(metrics) {
        metricsGrid.innerHTML = '';

        Object.keys(metrics).forEach(key => {
            if (key === 'confusion_matrix') return; // Skip confusion matrix in metrics

            const card = document.createElement('div');
            card.className = 'metric-card';

            const value = document.createElement('div');
            value.className = 'metric-value';
            value.textContent = typeof metrics[key] === 'number'
                ? metrics[key].toFixed(4)
                : metrics[key];

            const label = document.createElement('div');
            label.className = 'metric-label';
            label.textContent = key.replace(/_/g, ' ').toUpperCase();

            card.appendChild(value);
            card.appendChild(label);
            metricsGrid.appendChild(card);
        });
    }

    // Display plots
    function displayPlots(plotData) {
        if (!plotData) return;

        // Main plot (scatter or actual vs predicted)
        if (plotData.scatter) {
            const trace = {
                x: plotData.scatter.x,
                y: plotData.scatter.y,
                mode: 'markers',
                type: 'scatter',
                marker: {
                    size: 8,
                    color: '#667eea',
                    opacity: 0.7
                }
            };

            const layout = {
                title: 'Data Visualization',
                xaxis: { title: 'Feature 1' },
                yaxis: { title: 'Feature 2' },
                paper_bgcolor: 'rgba(0,0,0,0)',
                plot_bgcolor: 'rgba(0,0,0,0)',
                font: { color: '#888' }
            };

            Plotly.newPlot('main-plot', [trace], layout, { responsive: true });
        }

        // Confusion matrix
        if (plotData.confusion_matrix) {
            const trace = {
                z: plotData.confusion_matrix,
                type: 'heatmap',
                colorscale: 'Blues'
            };

            const layout = {
                title: 'Confusion Matrix',
                xaxis: { title: 'Predicted' },
                yaxis: { title: 'Actual' },
                paper_bgcolor: 'rgba(0,0,0,0)',
                plot_bgcolor: 'rgba(0,0,0,0)',
                font: { color: '#888' }
            };

            Plotly.newPlot('secondary-plot', [trace], layout, { responsive: true });
        }
    }

    // AI Analysis
    aiAskBtn.addEventListener('click', async () => {
        const question = aiQuestion.value.trim();

        if (!question) {
            alert('Please enter a question');
            return;
        }

        if (!currentResults) {
            alert('Please train a model first');
            return;
        }

        aiAskBtn.disabled = true;
        aiAskBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Asking...';
        aiResponse.textContent = 'AI is thinking...';
        aiResponse.classList.add('show');

        try {
            // Prepare context
            const context = `I trained a ${currentAlgorithm.name} model with these results: ${JSON.stringify(currentResults.metrics)}. ${question}`;

            // Use global askGemini function
            const answer = await window.askGemini(context);

            aiResponse.innerHTML = answer.replace(/\n/g, '<br>');
        } catch (error) {
            console.error('AI error:', error);
            aiResponse.textContent = 'Error getting AI response: ' + error.message;
        } finally {
            aiAskBtn.disabled = false;
            aiAskBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Ask Gemini AI';
        }
    });

    // Initialize
    loadAlgorithms();
});
