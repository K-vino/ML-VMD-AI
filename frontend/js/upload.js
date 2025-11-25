window.initUpload = function () {
    console.log("Initializing Upload Page...");

    const uploadZone = document.getElementById('upload-zone');
    const fileInput = document.getElementById('file-input');
    const datasetPreview = document.getElementById('dataset-preview');

    if (!uploadZone || !fileInput || !datasetPreview) return;

    let currentData = null;

    // Click to browse
    uploadZone.addEventListener('click', () => fileInput.click());

    // Drag and drop
    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.classList.add('dragover');
    });

    uploadZone.addEventListener('dragleave', () => {
        uploadZone.classList.remove('dragover');
    });

    uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.classList.remove('dragover');
        const file = e.dataTransfer.files[0];
        if (file && file.name.endsWith('.csv')) {
            processFile(file);
        } else {
            alert('Please upload a CSV file');
        }
    });

    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) processFile(file);
    });

    function processFile(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const text = e.target.result;
            const lines = text.split('\n').filter(line => line.trim());
            const headers = lines[0].split(',').map(h => h.trim());
            const rows = lines.slice(1, 6).map(line => line.split(',').map(cell => cell.trim()));

            currentData = { headers, rows, fullText: text };

            // Update stats
            const rowCountEl = document.getElementById('row-count');
            const colCountEl = document.getElementById('col-count');
            const fileSizeEl = document.getElementById('file-size');
            const missingCountEl = document.getElementById('missing-count');

            if (rowCountEl) rowCountEl.textContent = lines.length - 1;
            if (colCountEl) colCountEl.textContent = headers.length;
            if (fileSizeEl) fileSizeEl.textContent = (file.size / 1024).toFixed(2) + ' KB';

            // Count missing values
            let missing = 0;
            lines.slice(1).forEach(line => {
                line.split(',').forEach(cell => {
                    if (!cell.trim() || cell.trim().toLowerCase() === 'nan') missing++;
                });
            });
            if (missingCountEl) missingCountEl.textContent = missing;

            // Render table
            const thead = document.getElementById('table-head');
            const tbody = document.getElementById('table-body');
            if (thead) thead.innerHTML = '<tr>' + headers.map(h => `<th>${h}</th>`).join('') + '</tr>';
            if (tbody) tbody.innerHTML = rows.map(row =>
                '<tr>' + row.map(cell => `<td>${cell}</td>`).join('') + '</tr>'
            ).join('');

            // Show preview
            datasetPreview.classList.add('active');

            // Generate AI insights
            generateInsights(headers, rows, missing);

            // Store in localStorage
            localStorage.setItem('uploadedDataset', text);
        };
        reader.readAsText(file);
    }

    async function generateInsights(headers, rows, missing) {
        const insightsEl = document.getElementById('ai-insights-text');
        if (!insightsEl) return;

        const prompt = `Analyze this dataset: ${headers.length} columns (${headers.join(', ')}), ${rows.length} sample rows, ${missing} missing values. Provide 3 brief insights and recommendations for ML modeling.`;

        insightsEl.textContent = 'Analyzing...';

        if (window.askGemini) {
            const insights = await window.askGemini(prompt);
            insightsEl.textContent = insights;
        } else {
            insightsEl.textContent = '✓ Dataset looks good! Consider handling missing values before training.';
        }
    }

    const usePlaygroundBtn = document.getElementById('use-playground');
    if (usePlaygroundBtn) {
        usePlaygroundBtn.addEventListener('click', () => {
            if (window.router) {
                window.router.navigate('playground.html?dataset=custom');
            } else {
                window.location.href = 'playground.html?dataset=custom';
            }
        });
    }

    const uploadNewBtn = document.getElementById('upload-new');
    if (uploadNewBtn) {
        uploadNewBtn.addEventListener('click', () => {
            datasetPreview.classList.remove('active');
            fileInput.value = '';
        });
    }

    const downloadBtn = document.getElementById('download-cleaned');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            if (currentData) {
                const blob = new Blob([currentData.fullText], { type: 'text/csv' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'cleaned_dataset.csv';
                a.click();
            }
        });
    }
};
