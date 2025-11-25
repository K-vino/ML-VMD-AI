window.initAlgorithmDetail = async function () {
    console.log("Initializing Algorithm Detail Page...");

    const urlParams = new URLSearchParams(window.location.search);
    const algoId = urlParams.get('id');

    if (!algoId) {
        // If no ID, redirect to algorithms list
        if (window.router) window.router.navigate('algorithms.html');
        else window.location.href = 'algorithms.html';
        return;
    }

    // Elements
    const titleEl = document.getElementById('algo-title');
    const typeEl = document.getElementById('algo-type');
    const diffEl = document.getElementById('algo-difficulty');
    const theoryDesc = document.getElementById('theory-desc');
    const theoryIntuition = document.getElementById('theory-intuition');
    const theoryProsCons = document.getElementById('theory-pros-cons');
    const paramsForm = document.getElementById('params-form');

    // Experience Elements
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('csv-upload');
    const datasetPreview = document.getElementById('dataset-preview');
    const previewTable = document.getElementById('csv-preview-table');
    const targetSelect = document.getElementById('target-column');
    const trainCustomBtn = document.getElementById('train-custom-model');
    const expResults = document.getElementById('experience-results');

    let currentCsvContent = null; // Store CSV content for training

    // Tab Switching
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            const target = document.getElementById(tab.dataset.tab);
            if (target) target.classList.add('active');

            if (tab.dataset.tab === 'see') loadVisualization();
        });
    });

    // Fetch Algorithm Details
    try {
        // In a real app, we might fetch from backend. 
        // For now, if we have local data, we can use it, or fetch from API.
        // Assuming the previous implementation was correct about the API endpoint.
        // If API fails, we can fallback to window.algorithmsData if available.

        let algoData = null;

        try {
            const response = await fetch(`http://localhost:5000/api/algorithm/${algoId}`);
            if (response.ok) {
                algoData = await response.json();
            }
        } catch (e) {
            console.warn("Backend fetch failed, trying local data...");
        }

        if (!algoData && window.algorithmsData) {
            algoData = window.algorithmsData.find(a => a.id === algoId);
        }

        if (!algoData) throw new Error('Algorithm not found');

        // Populate UI
        if (titleEl) titleEl.textContent = algoData.name;
        if (typeEl) typeEl.textContent = algoData.type;
        if (diffEl) diffEl.textContent = algoData.difficulty;

        if (typeEl) typeEl.className = `badge ${algoData.type ? algoData.type.toLowerCase() : ''}`;
        if (diffEl) diffEl.className = `badge ${algoData.difficulty ? algoData.difficulty.toLowerCase() : ''}`;

        if (theoryDesc) theoryDesc.textContent = algoData.description;
        if (theoryIntuition) theoryIntuition.textContent = algoData.intuition || "Intuition content coming soon...";

        if (theoryProsCons) {
            theoryProsCons.innerHTML = '';
            if (algoData.pros) {
                algoData.pros.forEach(pro => theoryProsCons.innerHTML += `<li>✅ ${pro}</li>`);
                if (algoData.cons) algoData.cons.forEach(con => theoryProsCons.innerHTML += `<li>❌ ${con}</li>`);
            } else {
                theoryProsCons.innerHTML = '<li>Content loading...</li>';
            }
        }

        // Setup Practice Params
        if (algoData.params && paramsForm) {
            setupParams(algoData.params, paramsForm);
        }

    } catch (error) {
        console.error("Error loading algorithm:", error);
        if (titleEl) titleEl.textContent = "Error Loading Algorithm";
    }

    // --- Visualization Logic (SEE Tab) ---
    function loadVisualization() {
        if (!document.getElementById('viz-plot')) return;
        // Simple Plotly mock
        const trace1 = {
            x: [1, 2, 3, 4],
            y: [10, 15, 13, 17],
            mode: 'markers',
            type: 'scatter'
        };
        const layout = {
            title: 'Live Visualization (Mock)',
            autosize: true,
            paper_bgcolor: 'rgba(0,0,0,0)',
            plot_bgcolor: 'rgba(0,0,0,0)',
            font: { color: '#fff' }
        };
        Plotly.newPlot('viz-plot', [trace1], layout);
    }

    // --- Practice Logic (PRACTICE Tab) ---
    function setupParams(params, form) {
        form.innerHTML = '';
        params.forEach(param => {
            const div = document.createElement('div');
            div.className = 'form-group';
            let inputHtml = '';

            if (param.type === 'select') {
                inputHtml = `<select name="${param.id}" class="form-control">`;
                param.options.forEach(opt => {
                    inputHtml += `<option value="${opt}" ${opt === param.default ? 'selected' : ''}>${opt}</option>`;
                });
                inputHtml += `</select>`;
            } else if (param.type === 'boolean') {
                inputHtml = `<select name="${param.id}" class="form-control">
                    <option value="true" ${param.default === true ? 'selected' : ''}>True</option>
                    <option value="false" ${param.default === false ? 'selected' : ''}>False</option>
                 </select>`;
            } else {
                inputHtml = `<input type="${param.type === 'number' ? 'number' : 'text'}" 
                       name="${param.id}" 
                       value="${param.default}" 
                       min="${param.min || ''}" 
                       max="${param.max || ''}"
                       step="${param.step || ''}"
                       class="form-control">`;
            }

            div.innerHTML = `<label>${param.name}</label>${inputHtml}`;
            form.appendChild(div);
        });
    }

    const runPracticeBtn = document.getElementById('run-practice');
    if (runPracticeBtn) {
        runPracticeBtn.addEventListener('click', async () => {
            const resultsDiv = document.getElementById('practice-results');
            if (resultsDiv) resultsDiv.innerHTML = '<p>Training model...</p>';

            // Gather params
            const formData = new FormData(paramsForm);
            const params = {};
            for (let [key, value] of formData.entries()) {
                // Simple type conversion
                if (!isNaN(value) && value !== '') {
                    params[key] = parseFloat(value);
                } else if (value === 'true') {
                    params[key] = true;
                } else if (value === 'false') {
                    params[key] = false;
                } else {
                    params[key] = value;
                }
            }

            try {
                const response = await fetch('http://localhost:5000/api/run-experiment', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        algorithm: algoId,
                        dataset: 'iris', // Default for practice
                        params: params
                    })
                });

                const data = await response.json();

                if (data.error) throw new Error(data.error);

                // Display Metrics
                let metricsHtml = '';
                if (data.metrics) {
                    for (const [key, val] of Object.entries(data.metrics)) {
                        if (key !== 'confusion_matrix') {
                            metricsHtml += `
                                <div class="metric-card">
                                    <h4>${key.toUpperCase()}</h4>
                                    <p class="score">${typeof val === 'number' ? val.toFixed(3) : val}</p>
                                </div>
                            `;
                        }
                    }
                }
                if (resultsDiv) resultsDiv.innerHTML = metricsHtml;

                // Plot
                if (data.plot_data) {
                    const plotData = data.plot_data;
                    const trace = {
                        x: plotData.x,
                        y: plotData.y,
                        mode: 'markers',
                        type: 'scatter',
                        marker: { color: plotData.c || 'blue' }
                    };
                    Plotly.newPlot('practice-plot', [trace], {
                        title: 'Model Results',
                        paper_bgcolor: 'rgba(0,0,0,0)',
                        plot_bgcolor: 'rgba(0,0,0,0)',
                        font: { color: '#fff' }
                    });
                }

            } catch (error) {
                if (resultsDiv) resultsDiv.innerHTML = `<p class="error">Error: ${error.message}</p>`;
            }
        });
    }

    // --- Experience Logic (Upload CSV) ---
    if (dropZone && fileInput) {
        dropZone.addEventListener('click', () => fileInput.click());

        fileInput.addEventListener('change', async (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const formData = new FormData();
            formData.append('file', file);

            try {
                const response = await fetch('http://localhost:5000/api/upload', {
                    method: 'POST',
                    body: formData
                });
                const data = await response.json();

                if (data.error) throw new Error(data.error);

                // Show Preview
                if (datasetPreview) datasetPreview.classList.remove('hidden');
                currentCsvContent = data.csv_content;

                // Populate Target Select
                if (targetSelect) {
                    targetSelect.innerHTML = '';
                    data.columns.forEach(col => {
                        const option = document.createElement('option');
                        option.value = col;
                        option.textContent = col;
                        targetSelect.appendChild(option);
                    });
                }

                // Show Table Preview (First 5 rows)
                if (previewTable) {
                    let tableHtml = '<table><thead><tr>';
                    data.columns.forEach(col => tableHtml += `<th>${col}</th>`);
                    tableHtml += '</tr></thead><tbody>';
                    data.preview.forEach(row => {
                        tableHtml += '<tr>';
                        data.columns.forEach(col => tableHtml += `<td>${row[col]}</td>`);
                        tableHtml += '</tr>';
                    });
                    tableHtml += '</tbody></table>';
                    previewTable.innerHTML = tableHtml;
                }

            } catch (error) {
                alert('Upload failed: ' + error.message);
            }
        });
    }

    if (trainCustomBtn) {
        trainCustomBtn.addEventListener('click', async () => {
            if (expResults) expResults.classList.remove('hidden');
            const metricsDiv = document.getElementById('exp-metrics');
            if (metricsDiv) metricsDiv.innerHTML = 'Training...';

            const targetCol = targetSelect ? targetSelect.value : null;

            try {
                const response = await fetch('http://localhost:5000/api/run-experiment', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        algorithm: algoId,
                        custom_csv: currentCsvContent,
                        target_col: targetCol,
                        params: {}
                    })
                });

                const data = await response.json();
                if (data.error) throw new Error(data.error);

                // Render Results
                let metricsHtml = '';
                if (data.metrics) {
                    for (const [key, val] of Object.entries(data.metrics)) {
                        if (key !== 'confusion_matrix') {
                            metricsHtml += `
                                <div class="metric-card">
                                    <h4>${key.toUpperCase()}</h4>
                                    <p class="score">${typeof val === 'number' ? val.toFixed(3) : val}</p>
                                </div>
                            `;
                        }
                    }
                }
                if (metricsDiv) metricsDiv.innerHTML = metricsHtml;

                // Plot
                if (data.plot_data) {
                    const plotData = data.plot_data;
                    const trace = {
                        x: plotData.x,
                        y: plotData.y,
                        mode: 'markers',
                        type: 'scatter',
                        marker: { color: plotData.c || 'green' }
                    };
                    Plotly.newPlot('exp-plot', [trace], {
                        title: 'Custom Model Results',
                        paper_bgcolor: 'rgba(0,0,0,0)',
                        plot_bgcolor: 'rgba(0,0,0,0)',
                        font: { color: '#fff' }
                    });
                }

            } catch (error) {
                if (metricsDiv) metricsDiv.innerHTML = `<p class="error">Error: ${error.message}</p>`;
            }
        });
    }

    // --- AI Integration ---
    const modal = document.getElementById('ai-modal');
    const closeModal = document.querySelector('.close-modal');
    const aiResponse = document.getElementById('ai-response');

    document.querySelectorAll('.ai-explain-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const topic = btn.dataset.topic;
            if (modal) modal.classList.remove('hidden');
            if (aiResponse) aiResponse.textContent = "Thinking...";

            const prompt = `Explain the ${topic} of ${titleEl ? titleEl.textContent : 'this algorithm'} in simple terms for a beginner.`;
            const response = window.askGemini ? await window.askGemini(prompt) : "AI not available.";
            if (aiResponse) aiResponse.textContent = response;
        });
    });

    if (closeModal && modal) {
        closeModal.addEventListener('click', () => {
            modal.classList.add('hidden');
        });
    }
};
