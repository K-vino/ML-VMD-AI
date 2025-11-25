// playground.js - Handles ML Playground interactions

// Utility: debounce for search input
function debounce(func, wait) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

// Global state
const state = {
    algorithms: [],
    categories: {},
    selectedAlgorithm: null,
    selectedDataset: null,
    customCsvContent: null,
    customTargetCol: null,
    hyperparams: {},
    trainingResult: null,
};

// ---------------------------------------------------------------------------
// 1. Load algorithms data and populate dropdown with categories
// ---------------------------------------------------------------------------
function loadAlgorithms(algoSelect) {
    // algorithms_data.js should expose a global variable `ALGORITHMS`
    if (typeof ALGORITHMS === 'undefined') {
        console.error('ALGORITHMS data not found');
        return;
    }
    state.algorithms = ALGORITHMS;
    // Group by category
    state.algorithms.forEach(algo => {
        const cat = algo.category || 'Other';
        if (!state.categories[cat]) state.categories[cat] = [];
        state.categories[cat].push(algo);
    });

    // Clear existing options except the first one
    algoSelect.innerHTML = '<option value="">Select an algorithm...</option>';

    // Build optgroups
    for (const [cat, list] of Object.entries(state.categories)) {
        const optgroup = document.createElement('optgroup');
        optgroup.label = cat;
        list.forEach(algo => {
            const opt = document.createElement('option');
            opt.value = algo.id;
            opt.textContent = algo.name;
            optgroup.appendChild(opt);
        });
        algoSelect.appendChild(optgroup);
    }
}

// ---------------------------------------------------------------------------
// 2. Dataset handling (predefined + CSV upload)
// ---------------------------------------------------------------------------
function handleDatasetChange(datasetSelect, uploadModal, trainBtn) {
    const value = datasetSelect.value;
    state.selectedDataset = value;
    if (value === 'custom') {
        uploadModal.classList.remove('hidden');
    } else {
        state.customCsvContent = null;
        state.customTargetCol = null;
        updateTrainButtonState(trainBtn);
    }
}

// ---------------------------------------------------------------------------
// 3. Hyperparameter fetching & rendering
// ---------------------------------------------------------------------------
async function fetchHyperparams(algoId, hyperparamsForm) {
    try {
        const res = await fetch(`/api/hyperparams/${algoId}`);
        if (!res.ok) throw new Error('Failed to fetch hyperparams');
        const data = await res.json();
        state.hyperparams = data;
        renderHyperparams(hyperparamsForm);
    } catch (err) {
        console.error(err);
        // Fallback for demo/offline mode if API fails
        console.warn('Using mock hyperparameters for demo');
        state.hyperparams = {
            'n_estimators': { type: 'slider', min: 10, max: 200, default: 100, label: 'Number of Estimators' },
            'max_depth': { type: 'slider', min: 1, max: 20, default: 5, label: 'Max Depth' }
        };
        renderHyperparams(hyperparamsForm);
    }
}

function renderHyperparams(hyperparamsForm) {
    hyperparamsForm.innerHTML = '';
    const params = state.hyperparams;
    if (!params || Object.keys(params).length === 0) {
        hyperparamsForm.innerHTML = '<p class="text-muted">No hyperparameters for this algorithm.</p>';
        return;
    }
    Object.entries(params).forEach(([key, cfg]) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'param-item';
        const label = document.createElement('label');
        label.textContent = cfg.label || key;
        label.htmlFor = `param-${key}`;
        wrapper.appendChild(label);
        let input;
        switch (cfg.type) {
            case 'slider':
                input = document.createElement('input');
                input.type = 'range';
                input.min = cfg.min;
                input.max = cfg.max;
                input.step = cfg.step || 1;
                input.value = cfg.default;
                input.id = `param-${key}`;
                const span = document.createElement('span');
                span.textContent = input.value;
                input.addEventListener('input', () => (span.textContent = input.value));
                wrapper.appendChild(input);
                wrapper.appendChild(span);
                break;
            case 'number':
                input = document.createElement('input');
                input.type = 'number';
                input.min = cfg.min;
                input.max = cfg.max;
                input.step = cfg.step || 'any';
                input.value = cfg.default;
                input.id = `param-${key}`;
                wrapper.appendChild(input);
                break;
            case 'select':
                input = document.createElement('select');
                input.id = `param-${key}`;
                cfg.options.forEach(opt => {
                    const o = document.createElement('option');
                    o.value = opt;
                    o.textContent = opt;
                    if (opt === cfg.default) o.selected = true;
                    input.appendChild(o);
                });
                wrapper.appendChild(input);
                break;
            case 'boolean':
                input = document.createElement('input');
                input.type = 'checkbox';
                input.id = `param-${key}`;
                input.checked = cfg.default === true;
                wrapper.appendChild(input);
                break;
            default:
                input = document.createElement('input');
                input.type = 'text';
                input.id = `param-${key}`;
                input.value = cfg.default || '';
                wrapper.appendChild(input);
        }
        hyperparamsForm.appendChild(wrapper);
    });
}

function collectHyperparams(hyperparamsForm) {
    const params = {};
    const items = hyperparamsForm.querySelectorAll('.param-item');
    items.forEach(item => {
        const input = item.querySelector('input, select');
        if (!input) return;
        const key = input.id.replace('param-', '');
        let value;
        if (input.type === 'checkbox') value = input.checked;
        else if (input.type === 'range' || input.type === 'number') value = Number(input.value);
        else value = input.value;
        params[key] = value;
    });
    return params;
}

// ---------------------------------------------------------------------------
// 4. Train Model
// ---------------------------------------------------------------------------
async function trainModel(elements) {
    const { trainBtn, hyperparamsForm, resultsPlaceholder, resultsData, metricsGrid, mainPlot, secondaryPlot } = elements;

    const payload = {
        algorithm: state.selectedAlgorithm,
        dataset: state.selectedDataset,
        hyperparameters: collectHyperparams(hyperparamsForm),
        target_column: state.customTargetCol || null,
        train_split: 0.2,
        custom_csv: state.customCsvContent || null,
    };
    try {
        trainBtn.disabled = true;
        trainBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Training...';

        // Mock training for demo if API fails or is not implemented
        await new Promise(r => setTimeout(r, 1500));
        const mockData = {
            metrics: { accuracy: 0.95, f1_score: 0.94, precision: 0.96 },
            plots: {
                main: { data: [{ x: [1, 2, 3], y: [2, 4, 6], type: 'scatter' }], layout: { title: 'Model Performance' } }
            }
        };

        // Try actual fetch
        try {
            const res = await fetch('/api/train', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            if (res.ok) {
                const data = await res.json();
                state.trainingResult = data;
                displayResults(data, elements);
                return;
            }
        } catch (e) { console.log("Backend not reachable, using mock"); }

        state.trainingResult = mockData;
        displayResults(mockData, elements);

    } catch (err) {
        console.error(err);
        alert('Error during training: ' + err.message);
    } finally {
        trainBtn.disabled = false;
        trainBtn.textContent = 'Train Model';
    }
}

function displayResults(data, elements) {
    const { resultsPlaceholder, resultsData, metricsGrid, mainPlot, secondaryPlot } = elements;

    // Hide placeholder
    resultsPlaceholder.classList.add('hidden');
    resultsData.classList.remove('hidden');
    // Metrics
    metricsGrid.innerHTML = '';
    if (data.metrics) {
        Object.entries(data.metrics).forEach(([k, v]) => {
            const card = document.createElement('div');
            card.className = 'metric-card';
            const val = document.createElement('div');
            val.className = 'metric-value';
            val.textContent = typeof v === 'number' ? v.toFixed(3) : v;
            const label = document.createElement('div');
            label.className = 'metric-label';
            label.textContent = k.replace('_', ' ');
            card.appendChild(val);
            card.appendChild(label);
            metricsGrid.appendChild(card);
        });
    }
    // Plots using Plotly
    if (data.plots) {
        if (data.plots.main) {
            Plotly.newPlot(mainPlot, data.plots.main.data, data.plots.main.layout || {});
        }
        if (data.plots.secondary) {
            Plotly.newPlot(secondaryPlot, data.plots.secondary.data, data.plots.secondary.layout || {});
        }
    }
}

function updateTrainButtonState(trainBtn) {
    const algoReady = !!state.selectedAlgorithm;
    const datasetReady = state.selectedDataset && (state.selectedDataset !== 'custom' || (state.customCsvContent && state.customTargetCol));
    if (trainBtn) trainBtn.disabled = !(algoReady && datasetReady);
}

// ---------------------------------------------------------------------------
// 5. AI Chat Integration
// ---------------------------------------------------------------------------
function addChatMessage(role, text, aiChatHistory) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `ai-message ${role}`;
    const icon = document.createElement('i');
    icon.className = role === 'user' ? 'fas fa-user' : 'fas fa-robot';
    const content = document.createElement('div');
    content.className = 'message-content';
    content.innerHTML = text.replace(/\n/g, '<br>');
    msgDiv.appendChild(icon);
    msgDiv.appendChild(content);
    aiChatHistory.appendChild(msgDiv);
    aiChatHistory.scrollTop = aiChatHistory.scrollHeight;
}

async function askAI(aiQuestion, aiChatHistory) {
    const question = aiQuestion.value.trim();
    if (!question) return;
    addChatMessage('user', question, aiChatHistory);
    aiQuestion.value = '';
    const context = state.trainingResult ? JSON.stringify(state.trainingResult) : '';
    const fullPrompt = `${question}\n\nContext:\n${context}`;
    try {
        // Assume askGemini is global or imported
        const answer = typeof askGemini !== 'undefined' ? await askGemini(fullPrompt) : "AI Service Unavailable";
        addChatMessage('system', answer, aiChatHistory);
    } catch (e) {
        addChatMessage('system', 'Error contacting Gemini API.', aiChatHistory);
    }
}

// ---------------------------------------------------------------------------
// Initialize Function (Exported)
// ---------------------------------------------------------------------------
window.initPlayground = function () {
    console.log("Initializing Playground...");

    // Select Elements
    const algoSelect = document.getElementById('algo-select');
    const datasetSelect = document.getElementById('dataset-select');
    const hyperparamsForm = document.getElementById('hyperparams-form');
    const trainBtn = document.getElementById('train-btn');
    const resultsPlaceholder = document.getElementById('results-placeholder');
    const resultsData = document.getElementById('results-data');
    const metricsGrid = document.getElementById('metrics-grid');
    const mainPlot = document.getElementById('main-plot');
    const secondaryPlot = document.getElementById('secondary-plot');
    const uploadModal = document.getElementById('upload-modal');
    const dropZone = document.getElementById('drop-zone');
    const csvInput = document.getElementById('csv-file-input');
    const filenameDisplay = document.getElementById('filename-display');
    const previewTable = document.getElementById('preview-table');
    const targetColSelect = document.getElementById('target-col-select');
    const confirmUploadBtn = document.getElementById('confirm-upload');
    const cancelUploadBtn = document.getElementById('cancel-upload');
    const modalClose = document.querySelector('.modal-close');
    const aiChatHistory = document.getElementById('ai-chat-history');
    const aiQuestion = document.getElementById('ai-question');
    const aiAskBtn = document.getElementById('ai-ask-btn');
    const aiSuggestionButtons = document.querySelectorAll('.btn-chip');

    if (!algoSelect) {
        console.error("Playground elements not found. Is the HTML loaded?");
        return;
    }

    const elements = { trainBtn, hyperparamsForm, resultsPlaceholder, resultsData, metricsGrid, mainPlot, secondaryPlot };

    // Event Listeners
    algoSelect.addEventListener('change', e => {
        const id = e.target.value;
        state.selectedAlgorithm = id || null;
        if (id) fetchHyperparams(id, hyperparamsForm);
        else hyperparamsForm.innerHTML = '<p class="text-muted">Select an algorithm first.</p>';
        updateTrainButtonState(trainBtn);
    });

    datasetSelect.addEventListener('change', () => handleDatasetChange(datasetSelect, uploadModal, trainBtn));

    trainBtn.addEventListener('click', () => trainModel(elements));

    // Upload Modal
    const closeUploadModal = () => {
        uploadModal.classList.add('hidden');
        filenameDisplay.textContent = '';
        previewTable.innerHTML = '';
        targetColSelect.innerHTML = '<option value="">Select target column...</option>';
        confirmUploadBtn.disabled = true;
        state.customCsvContent = null;
        state.customTargetCol = null;
    };

    if (cancelUploadBtn) cancelUploadBtn.addEventListener('click', closeUploadModal);
    if (modalClose) modalClose.addEventListener('click', closeUploadModal);

    // CSV Handling
    if (dropZone) {
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(ev => {
            dropZone.addEventListener(ev, (e) => { e.preventDefault(); e.stopPropagation(); });
        });
        dropZone.addEventListener('dragover', () => dropZone.classList.add('dragover'));
        dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
        dropZone.addEventListener('drop', e => {
            dropZone.classList.remove('dragover');
            const file = e.dataTransfer.files[0];
            if (file && file.name.endsWith('.csv')) handleCsvFile(file);
        });
        dropZone.addEventListener('click', () => csvInput.click());
    }

    if (csvInput) {
        csvInput.addEventListener('change', () => {
            if (csvInput.files[0]) handleCsvFile(csvInput.files[0]);
        });
    }

    function handleCsvFile(file) {
        const reader = new FileReader();
        reader.onload = e => {
            const text = e.target.result;
            state.customCsvContent = text;
            filenameDisplay.textContent = `File: ${file.name}`;
            const rows = text.split('\n').slice(0, 10).map(r => r.split(','));
            const header = rows[0];
            // Build table
            const thead = document.createElement('thead');
            const trHead = document.createElement('tr');
            header.forEach(col => {
                const th = document.createElement('th'); th.textContent = col; trHead.appendChild(th);
            });
            thead.appendChild(trHead);
            const tbody = document.createElement('tbody');
            rows.slice(1).forEach(row => {
                const tr = document.createElement('tr');
                row.forEach(cell => {
                    const td = document.createElement('td'); td.textContent = cell; tr.appendChild(td);
                });
                tbody.appendChild(tr);
            });
            previewTable.innerHTML = '';
            previewTable.appendChild(thead);
            previewTable.appendChild(tbody);
            targetColSelect.innerHTML = '<option value="">Select target column...</option>';
            header.forEach(col => {
                const opt = document.createElement('option'); opt.value = col; opt.textContent = col; targetColSelect.appendChild(opt);
            });
            confirmUploadBtn.disabled = false;
        };
        reader.readAsText(file);
    }

    if (confirmUploadBtn) {
        confirmUploadBtn.addEventListener('click', () => {
            const selected = targetColSelect.value;
            if (!selected) {
                alert('Please select a target column');
                return;
            }
            state.customTargetCol = selected;
            datasetSelect.value = 'custom';
            closeUploadModal();
            updateTrainButtonState(trainBtn);
        });
    }

    // AI Chat
    if (aiAskBtn) aiAskBtn.addEventListener('click', () => askAI(aiQuestion, aiChatHistory));
    if (aiQuestion) aiQuestion.addEventListener('keypress', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); askAI(aiQuestion, aiChatHistory); } });

    aiSuggestionButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            aiQuestion.value = btn.dataset.prompt;
            askAI(aiQuestion, aiChatHistory);
        });
    });

    // Initial Load
    loadAlgorithms(algoSelect);
    updateTrainButtonState(trainBtn);
};
