document.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const algoId = urlParams.get('id');

    if (!algoId) {
        window.location.href = 'algorithms.html';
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
            document.getElementById(tab.dataset.tab).classList.add('active');

            if (tab.dataset.tab === 'see') loadVisualization();
        });
    });

    // Fetch Algorithm Details
    try {
        const response = await fetch(`http://localhost:5000/api/algorithm/${algoId}`);
        if (!response.ok) throw new Error('Algorithm not found');
        const algoData = await response.json();

        // Populate UI
        titleEl.textContent = algoData.name;
        typeEl.textContent = algoData.type;
        diffEl.textContent = algoData.difficulty;

        typeEl.className = `badge ${algoData.type.toLowerCase()}`;
        diffEl.className = `badge ${algoData.difficulty.toLowerCase()}`;

        theoryDesc.textContent = algoData.description;
        // Mocking intuition/pros/cons if not in backend yet, or assume backend provides it
        // For now, let's keep the mock fallback for text content if missing
        theoryIntuition.textContent = algoData.intuition || "Intuition content coming soon...";

        theoryProsCons.innerHTML = '';
        if (algoData.pros) {
            algoData.pros.forEach(pro => theoryProsCons.innerHTML += `<li>✅ ${pro}</li>`);
            algoData.cons.forEach(con => theoryProsCons.innerHTML += `<li>❌ ${con}</li>`);
        } else {
            theoryProsCons.innerHTML = '<li>Content loading...</li>';
        }

        // Setup Practice Params
        if (algoData.params) {
            setupParams(algoData.params);
        }

    } catch (error) {
        console.error("Error loading algorithm:", error);
        titleEl.textContent = "Error Loading Algorithm";
    }

    // --- Visualization Logic (SEE Tab) ---
    function loadVisualization() {
        // Simple Plotly mock
        const trace1 = {
            x: [1, 2, 3, 4],
            y: [10, 15, 13, 17],
            mode: 'markers',
            type: 'scatter'
        };
        const layout = {
            title: 'Live Visualization (Mock)',
            autosize: true
        };
        Plotly.newPlot('viz-plot', [trace1], layout);
    }

    // --- Practice Logic (PRACTICE Tab) ---
    function setupParams(params) {
        paramsForm.innerHTML = '';
        params.forEach(param => {
            const div = document.createElement('div');
            div.className = 'form-group';
            let inputHtml = '';

            if (param.type === 'select') {
                inputHtml = `<select name="${param.id}">`;
                param.options.forEach(opt => {
                    inputHtml += `<option value="${opt}" ${opt === param.default ? 'selected' : ''}>${opt}</option>`;
                });
                inputHtml += `</select>`;
            } else if (param.type === 'boolean') {
                inputHtml = `<select name="${param.id}">
                    <option value="true" ${param.default === true ? 'selected' : ''}>True</option>
                    <option value="false" ${param.default === false ? 'selected' : ''}>False</option>
                 </select>`;
            } else {
                inputHtml = `<input type="${param.type === 'number' ? 'number' : 'text'}" 
                       name="${param.id}" 
                       value="${param.default}" 
                       min="${param.min || ''}" 
                       max="${param.max || ''}"
                       step="${param.step || ''}">`;
            }

            div.innerHTML = `<label>${param.name}</label>${inputHtml}`;
            paramsForm.appendChild(div);
        });
    }

    document.getElementById('run-practice').addEventListener('click', async () => {
        const resultsDiv = document.getElementById('practice-results');
        resultsDiv.innerHTML = '<p>Training model...</p>';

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
            resultsDiv.innerHTML = metricsHtml;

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
                Plotly.newPlot('practice-plot', [trace], { title: 'Model Results' });
            }

        } catch (error) {
            resultsDiv.innerHTML = `<p class="error">Error: ${error.message}</p>`;
        }
    });

    // --- Experience Logic (Upload CSV) ---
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
            datasetPreview.classList.remove('hidden');
            currentCsvContent = data.csv_content;

            // Populate Target Select
            targetSelect.innerHTML = '';
            data.columns.forEach(col => {
                const option = document.createElement('option');
                option.value = col;
                option.textContent = col;
                targetSelect.appendChild(option);
            });

            // Show Table Preview (First 5 rows)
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

        } catch (error) {
            alert('Upload failed: ' + error.message);
        }
    });

    trainCustomBtn.addEventListener('click', async () => {
        expResults.classList.remove('hidden');
        document.getElementById('exp-metrics').innerHTML = 'Training...';

        const targetCol = targetSelect.value;

        // Use default params for now or gather from practice form? 
        // Let's use default empty params for simplicity in this step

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

            // Render Results (Reuse logic or similar)
            let metricsHtml = '';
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
            document.getElementById('exp-metrics').innerHTML = metricsHtml;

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
                Plotly.newPlot('exp-plot', [trace], { title: 'Custom Model Results' });
            }

        } catch (error) {
            document.getElementById('exp-metrics').innerHTML = `<p class="error">Error: ${error.message}</p>`;
        }
    });

    // --- AI Integration ---
    const modal = document.getElementById('ai-modal');
    const closeModal = document.querySelector('.close-modal');
    const aiResponse = document.getElementById('ai-response');

    document.querySelectorAll('.ai-explain-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const topic = btn.dataset.topic;
            modal.classList.remove('hidden');
            aiResponse.textContent = "Thinking...";

            const prompt = `Explain the ${topic} of ${titleEl.textContent} in simple terms for a beginner.`;
            const response = await window.askGemini(prompt);
            aiResponse.textContent = response;
        });
    });

    closeModal.addEventListener('click', () => {
        modal.classList.add('hidden');
    });
});
