function showTab(tabName) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => content.classList.remove('active'));

    // Update Navbar Links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-tab') === tabName) {
            link.classList.add('active');
        }
    });

    // Hide global results when switching tabs
    const resultDiv = document.getElementById('result');
    if (resultDiv) resultDiv.style.display = 'none';

    // Show selected tab content
    const selectedTab = document.getElementById(tabName + '-tab');
    if (selectedTab) selectedTab.classList.add('active');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Load History if tab is history
    if (tabName === 'history') {
        loadHistory();
    }
}

// Cinematic Background Data Generator
function initCinematicBackground() {
    const container = document.getElementById('floating-data');
    if (!container) return;

    const words = ['encrypt', 'decrypt', 'block', 'hash', 'verify', 'sign', 'nonce', 'cipher', 'aes', 'rsa', 'sha256', 'ecb', 'cbc', 'keygen', 'secure', 'protocol', 'stream', 'entropy', 'key', 'iv', 'salt', 'padding', 'pkcs7', 'gcm'];

    for (let i = 0; i < 40; i++) {
        const span = document.createElement('span');
        span.textContent = words[Math.floor(Math.random() * words.length)];

        // Random positioning
        const top = Math.random() * 100;
        const left = Math.random() * 100;

        span.style.top = `${top}%`;
        span.style.left = `${left}%`;

        // Random animation duration and delay
        const duration = 15 + Math.random() * 30;
        const delay = Math.random() * -20;

        span.style.animation = `floatAround ${duration}s linear infinite`;
        span.style.animationDelay = `${delay}s`;

        container.appendChild(span);
    }
}

// Add float animation keyframes dynamically if not in CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes floatAround {
        0% { transform: translate(0, 0) rotate(0deg); opacity: 0; }
        10% { opacity: 0.15; }
        90% { opacity: 0.15; }
        100% { transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) rotate(360deg); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    initCinematicBackground();
});

function handleFileUpload() {
    const fileInput = document.getElementById('fileInput');
    const file = fileInput.files[0];
    const filePreview = document.getElementById('filePreview');
    const fileContent = document.getElementById('fileContent');

    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            fileContent.value = e.target.result;
            filePreview.style.display = 'block';
        };
        reader.readAsText(file);
    }
}

function handleMainFileUpload() {
    const fileInput = document.getElementById('fileInputMain');
    const file = fileInput.files[0];
    const codeInput = document.getElementById('codeInput');

    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            codeInput.value = e.target.result;
            // Visual feedback
            codeInput.style.borderColor = 'var(--primary-color)';
            setTimeout(() => {
                codeInput.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            }, 1500);
        };
        reader.readAsText(file);
    }
}

// Drag and Drop functionality
document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('fileUploadZone');

    if (dropZone) {
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, preventDefaults, false);
        });

        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }

        ['dragenter', 'dragover'].forEach(eventName => {
            dropZone.addEventListener(eventName, () => {
                dropZone.classList.add('drag-over');
            }, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, () => {
                dropZone.classList.remove('drag-over');
            }, false);
        });

        dropZone.addEventListener('drop', (e) => {
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                const file = files[0];
                const codeInput = document.getElementById('codeInput');
                const reader = new FileReader();
                reader.onload = function (event) {
                    codeInput.value = event.target.result;
                    codeInput.style.borderColor = 'var(--primary-color)';
                    setTimeout(() => {
                        codeInput.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    }, 1500);
                };
                reader.readAsText(file);
            }
        }, false);

        // Click to upload
        dropZone.addEventListener('click', () => {
            document.getElementById('fileInputMain').click();
        });
    }

    // Hex File Upload Zone
    const hexDropZone = document.getElementById('hexFileUploadZone');

    if (hexDropZone) {
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            hexDropZone.addEventListener(eventName, preventDefaults, false);
        });

        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }

        ['dragenter', 'dragover'].forEach(eventName => {
            hexDropZone.addEventListener(eventName, () => {
                hexDropZone.classList.add('drag-over');
            }, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            hexDropZone.addEventListener(eventName, () => {
                hexDropZone.classList.remove('drag-over');
            }, false);
        });

        hexDropZone.addEventListener('drop', (e) => {
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                const file = files[0];
                const hexInput = document.getElementById('hexInput');
                const reader = new FileReader();
                reader.onload = function (event) {
                    // Convert binary to hex if needed
                    const content = event.target.result;
                    if (typeof content === 'string') {
                        hexInput.value = content.replace(/[^0-9a-fA-F]/g, '');
                    } else {
                        // Binary file - convert to hex
                        const bytes = new Uint8Array(content);
                        const hexString = Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
                        hexInput.value = hexString;
                    }
                    hexInput.style.borderColor = 'var(--primary-color)';
                    setTimeout(() => {
                        hexInput.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    }, 1500);
                };
                // Try reading as text first
                reader.readAsText(file);
            }
        }, false);

        // Click to upload
        hexDropZone.addEventListener('click', () => {
            document.getElementById('hexFileInput').click();
        });
    }
});

function handleHexFileUpload() {
    const fileInput = document.getElementById('hexFileInput');
    const file = fileInput.files[0];
    const hexInput = document.getElementById('hexInput');

    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            const content = e.target.result;
            // Clean and extract hex data
            hexInput.value = content.replace(/[^0-9a-fA-F]/g, '');
            // Visual feedback
            hexInput.style.borderColor = 'var(--primary-color)';
            setTimeout(() => {
                hexInput.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            }, 1500);
        };
        reader.readAsText(file);
    }
}

function analyzeFile() {
    const fileContent = document.getElementById('fileContent').value;
    if (fileContent.trim()) {
        analyzeCodeContent(fileContent);
    }
}

function analyzeCode() {
    const code = document.getElementById('codeInput').value;
    if (code.trim()) {
        analyzeCodeContent(code);
    } else {
        alert('Please enter some code to analyze');
    }
}

function clearCode() {
    document.getElementById('codeInput').value = '';
    document.getElementById('result').style.display = 'none';
}

function clearHex() {
    document.getElementById('hexInput').value = '';
    document.getElementById('cipherResult').style.display = 'none';
}

function identifyCipher() {
    const hexData = document.getElementById('hexInput').value;
    if (!hexData.trim()) {
        alert('Please enter hexadecimal data');
        return;
    }

    const resultDiv = document.getElementById('cipherResult');
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = '<div style="text-align: center; padding: 20px;"><h3>🔍 Analyzing ciphertext...</h3></div>';

    fetch('/identify_cipher', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ hex_data: hexData })
    })
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                resultDiv.innerHTML = `<p class="error">Error: ${data.error}</p>`;
            } else {
                let html = '<h3>🎯 Identification Results:</h3>';

                // Top candidates
                html += '<div class="container glass-panel" style="margin-bottom: 20px;">';
                html += '<h4>Top Candidates:</h4>';
                data.top_candidates.forEach((candidate, idx) => {
                    const confidencePercent = (candidate.confidence * 100).toFixed(1);
                    const confidenceClass = candidate.confidence > 0.8 ? 'severity-high' :
                        candidate.confidence > 0.6 ? 'severity-medium' : 'severity-low';
                    html += `<div class="container ${confidenceClass}" style="margin: 10px 0;">`;
                    html += `<h5>#${idx + 1} - ${candidate.algorithm}</h5>`;
                    html += `<p><strong>Confidence:</strong> ${confidencePercent}%</p>`;
                    html += `<p><em>${candidate.reason}</em></p>`;
                    html += '</div>';
                });
                html += '</div>';

                // AI Advanced Identification
                if (data.ai_suggestion) {
                    html += '<div class="container glass-panel" style="margin-bottom: 20px; border: 2px solid var(--primary-color);">';
                    html += `<h4 style="color: var(--primary-color);">🤖 AI Suggested ID: ${data.ai_suggestion.ai_id}</h4>`;
                    html += `<p>${data.ai_suggestion.explanation}</p>`;
                    html += `<div style="background: rgba(0, 255, 136, 0.05); padding: 10px; border-radius: 8px; font-size: 0.9rem;">`;
                    html += `<strong>⚠️ Security Advice:</strong> ${data.ai_suggestion.recommendation}`;
                    html += '</div>';
                    html += '</div>';
                }

                // Advanced Analysis details (SIH-1681 Compliant)
                html += '<div class="container glass-panel">';
                html += '<h4>📊 Advanced Statistical Fingerprints:</h4>';

                // Grid layout for stats
                html += '<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 15px;">';
                html += `<div><strong>Data Length:</strong> ${data.analysis.data_length} bytes</div>`;
                html += `<div><strong>Entropy:</strong> ${data.analysis.entropy} / 8.0</div>`;
                html += `<div><strong>Compression Ratio:</strong> ${data.analysis.compression_ratio} (Target ~1.0)</div>`;
                html += `<div><strong>Bigram Repetition:</strong> ${data.analysis.bigram_repetition}</div>`;
                html += '</div>';

                html += '<table style="width:100%; border-collapse: collapse; margin-top: 10px;">';
                html += '<tr style="border-bottom: 1px solid #444;"><th>Feature</th><th>Value</th><th>Cryptographic Significance</th></tr>';
                html += `<tr><td>Skewness</td><td>${data.analysis.advanced.skewness}</td><td>Deviation from normal distribution</td></tr>`;
                html += `<tr><td>Kurtosis</td><td>${data.analysis.advanced.kurtosis}</td><td>Tail heaviness of byte curve</td></tr>`;
                html += `<tr><td>Chi-Square P-Value</td><td>${data.analysis.advanced.chi2_p_value}</td><td>Probability of uniformity (>0.05 is good)</td></tr>`;
                html += `<tr><td>Autocorrelation</td><td>${data.analysis.advanced.autocorrelation}</td><td>Pattern repetition (should be near 0)</td></tr>`;
                html += '</table>';

                if (data.analysis.block_analysis && data.analysis.block_analysis.length > 0) {
                    html += '<div style="margin-top: 15px;"><strong>Block Structure Analysis:</strong></div><ul>';
                    data.analysis.block_analysis.forEach(block => {
                        html += `<li>${block.block_size}-byte blocks: ${block.note} (Rep: ${(block.repetition_ratio * 100).toFixed(1)}%)</li>`;
                    });
                    html += '</ul>';
                }
                html += '</div>';

                resultDiv.innerHTML = html;

                // --- Explainability Section (Phase 3) ---
                // Create container if not exists
                if (!document.getElementById('explain-container')) {
                    const explainDiv = document.createElement('div');
                    explainDiv.id = 'explain-container';
                    explainDiv.className = 'container glass-panel';
                    explainDiv.style.marginTop = '20px';
                    explainDiv.innerHTML = `
                        <h4>🤖 Why this prediction? (AI Explanation)</h4>
                        <div id="explanation-loading">Loading explanation...</div>
                        <div id="explanation-content" style="display:none;">
                            <p>The <strong>Random Forest Model</strong> used the following features to make this decision:</p>
                            <div id="shap-chart" style="margin-top: 15px;"></div>
                        </div>
                    `;
                    resultDiv.appendChild(explainDiv);
                }

                // Call Explain Endpoint
                fetch('/explain_decision', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ ciphertext: hexData })
                })
                    .then(res => res.json())
                    .then(expData => {
                        const loadingDiv = document.getElementById('explanation-loading');
                        const contentDiv = document.getElementById('explanation-content');

                        if (expData.error) {
                            loadingDiv.innerHTML = `<span style="color:red">Explanation failed: ${expData.error}</span>`;
                            return;
                        }

                        loadingDiv.style.display = 'none';
                        contentDiv.style.display = 'block';

                        // Render simplistic bar chart using HTML/CSS
                        let chartHtml = '<table class="table table-sm" style="color:white; width:100%;">';
                        chartHtml += '<thead><tr><th>Feature</th><th>Impact</th><th>Value</th></tr></thead><tbody>';

                        if (expData.top_features) {
                            expData.top_features.forEach(feat => {
                                // Impact ranges roughly -1 to 1 for logits, normalize for visual
                                let color = feat.impact > 0 ? '#4caf50' : '#f44336'; // Green vs Red
                                let width = Math.min(Math.abs(feat.impact) * 500, 100); // Scale factor

                                chartHtml += `<tr>
                                <td width="30%">${feat.feature}</td>
                                <td width="50%">
                                    <div style="display:flex; align-items:center;">
                                        <div style="background:${color}; width:${width}%; height:10px; border-radius:5px; margin-right:8px;"></div>
                                        <small>${feat.impact > 0 ? '+' : ''}${feat.impact.toFixed(4)}</small>
                                    </div>
                                </td>
                                <td width="20%">${feat.value.toFixed(4)}</td>
                            </tr>`;
                            });
                        }
                        chartHtml += '</tbody></table>';
                        document.getElementById('shap-chart').innerHTML = chartHtml;
                    })
                    .catch(err => {
                        console.error("Explain error:", err);
                        document.getElementById('explanation-loading').innerText = 'Error loading explanation.';
                    });
            }
        })
        .catch(error => {
            resultDiv.innerHTML = `<p class="error">Error: ${error.message}</p>`;
        });
}


function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(function () {
        // Show feedback
        const btn = event.target;
        const originalText = btn.textContent;
        btn.textContent = 'Copied!';
        btn.style.background = '#28a745';
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '#28a745';
        }, 2000);
    });
}

function loadHexExample(type) {
    const input = document.getElementById('hexInput');

    if (type === 'ai_random') {
        const originalText = event.target.textContent;
        event.target.textContent = '🪄 Generating...';

        fetch('/generate_hex', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ category: 'sophisticated encryption' })
        })
            .then(res => res.json())
            .then(data => {
                if (data.hex) {
                    input.value = data.hex;
                    input.style.borderColor = 'var(--primary-color)';
                    setTimeout(() => { input.style.borderColor = 'rgba(255, 255, 255, 0.1)'; }, 1000);
                }
                event.target.textContent = originalText;
            })
            .catch(() => {
                event.target.textContent = originalText;
            });
        return;
    }

    const examples = {
        'aes_ecb': '6363636363636363636363636363636363636363636363636363636363636363', // Identical blocks
        'aes_cbc': 'a5910231cfb23194512e94321034912234019234012934012934012934012934', // Random/High entropy
        'rsa_2048': 'fb012e34567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'.repeat(8), // Large single block
        'des_legacy': '61626364656667686162636465666768' // 8-byte repetition
    };

    if (input && examples[type]) {
        input.value = examples[type];
        // Trigger visual feedback
        input.style.borderColor = 'var(--primary-color)';
        setTimeout(() => { input.style.borderColor = 'rgba(255, 255, 255, 0.1)'; }, 1000);
    }
}

function analyzeCodeContent(code) {
    const resultDiv = document.getElementById('result');

    resultDiv.style.display = 'block';
    resultDiv.innerHTML = '<div style="text-align: center; padding: 40px;"><h3>🔍 Analyzing your code...</h3><p>Please wait while we examine your cryptographic implementation...</p></div>';

    // Smooth scroll to result
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });

    fetch('/analyze', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code: code })
    })
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                resultDiv.innerHTML = `<p class="error">Error: ${data.error}</p>`;
            } else {
                let html = '<h3>🔍 Analysis Results:</h3>';
                html += `<p><strong>Detection:</strong> ${data.detection}</p>`;

                if (data.issues && data.issues.length > 0) {
                    html += '<h4>🚨 Security Issues Found:</h4>';
                    data.issues.forEach(issue => {
                        const severityClass = `severity-${issue.severity.toLowerCase()}`;
                        html += `<div class="container ${severityClass}">`;
                        html += `<h5>${issue.type} - ${issue.severity} Severity</h5>`;
                        html += `<p><strong>Problem:</strong> ${issue.problem}</p>`;
                        html += `<p><em>${issue.explanation}</em></p>`;
                        if (issue.cve_reference) {
                            html += `<p><small><strong>Reference:</strong> ${issue.cve_reference}</small></p>`;
                        }
                        html += '</div>';
                    });
                } else {
                    html += '<div class="container" style="border-left: 4px solid #28a745;"><p class="success">✅ No security issues detected! Your code follows cryptographic best practices.</p></div>';
                }

                if (data.suggestions) {
                    html += `<h4>🤖 AI-Powered Analysis:</h4>`;
                    html += `<div class="container glass-panel">`;
                    html += `<p>${data.suggestions.explanation}</p>`;

                    if (data.suggestions.secure_code) {
                        html += `<h5 style="margin-top: 15px; color: var(--primary-color);">✨ AI Recommended Secure Fix:</h5>`;
                        html += `<div class="code-snippet" style="border: 2px solid var(--primary-color); margin-top: 10px;">`;
                        html += `<button class="copy-btn" onclick="copyToClipboard(\`${data.suggestions.secure_code.replace(/`/g, '\\`')}\`)">Copy Secure Code</button>`;
                        html += `<pre><code>${data.suggestions.secure_code.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>`;
                        html += `</div>`;
                    }
                    html += `</div>`;
                }

                if (data.secure_snippets && Object.keys(data.secure_snippets).length > 0) {
                    html += '<h4>📚 Educational: Secure Code Examples</h4>';
                    Object.values(data.secure_snippets).forEach(snippet => {
                        html += `<div class="container">`;
                        html += `<h5>${snippet.title}</h5>`;
                        html += `<p>${snippet.description}</p>`;
                        html += `<div class="code-snippet">`;
                        html += `<button class="copy-btn" onclick="copyToClipboard(\`${snippet.code.replace(/`/g, '\\`')}\`)">Copy Code</button>`;
                        html += snippet.code;
                        html += '</div>';
                        if (snippet.security_features) {
                            html += '<div class="security-features">';
                            html += '<strong>🔒 Security Features:</strong><ul>';
                            snippet.security_features.forEach(feature => {
                                html += `<li>${feature}</li>`;
                            });
                            html += '</ul></div>';
                        }
                        html += '</div>';
                    });
                }

                resultDiv.innerHTML = html;
            }
        })
        .catch(error => {
            resultDiv.innerHTML = `<p class="error">Error: ${error.message}</p>`;
        });
}

function loadHistory() {
    const historyList = document.getElementById('history-list');
    historyList.innerHTML = '<p>Loading history...</p>';

    fetch('/history')
        .then(response => response.json())
        .then(data => {
            let html = '';

            // --- STATIC SECTION: RESEARCH HIGHLIGHTS ---
            html += `<div style="margin-bottom: 30px;">
                <h4 style="color: var(--primary-color);">📑 Security Research Highlights</h4>
                <div class="container glass-panel" style="border-left: 4px solid #f1c40f; margin-bottom: 15px;">
                    <h5>🚨 Common Vulnerability: Hardcoded RSA Keys</h5>
                    <p><small>Analyzed internal project 'SecureChat-v1' - Discovery of 2048-bit RSA keys stored in plaintext.</small></p>
                    <button class="secondary" style="font-size: 11px;" onclick="loadToAnalyzer('def get_private_key():\\n    return \"\"\"-----BEGIN RSA PRIVATE KEY-----\\nMIIEpAIBAAKCAQEA75... (truncated)\"\"\"')">🔬 Load Example</button>
                </div>
                <div class="container glass-panel" style="border-left: 4px solid #2ecc71; margin-bottom: 15px;">
                    <h5>✅ Secure Implementation: Fernet (GCM)</h5>
                    <p><small>Benchmark of AES-256-GCM vs CBC. Fernet provides 128-bit security with built-in authentication.</small></p>
                    <button class="secondary" style="font-size: 11px;" onclick="loadToAnalyzer('from cryptography.fernet import Fernet\\nkey = Fernet.generate_key()\\nf = Fernet(key)')">🔬 Load Example</button>
                </div>
            </div>`;

            html += `<h4 style="color: var(--primary-color); margin-top: 30px;">🕒 Recent Session Activity</h4>`;

            if (data.length === 0) {
                html += '<p>No session activity found yet. Run an analysis to see it here.</p>';
                historyList.innerHTML = html;
                return;
            }

            data.forEach(item => {
                html += `<div class="container glass-panel" style="border-left: 4px solid var(--primary-color); margin-bottom: 20px;">`;
                html += `<h5>📅 ${item.timestamp}</h5>`;
                html += `<p><strong>Detection:</strong> ${item.detection}</p>`;
                html += `<p><strong>Issues Found:</strong> ${item.issues_count}</p>`;
                html += `<div class="code-snippet" style="max-height: 100px; overflow: hidden; font-size: 12px; margin: 10px 0;">${item.code_snippet.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>`;
                html += `<button class="secondary" onclick="exportReport(${item.id})" style="font-size: 12px; margin-right: 5px;">⬇️ JSON</button>`;
                html += `<button onclick="exportPdf(${item.id})" style="font-size: 12px; background: #ef4444; color: white;">📄 PDF</button>`;
                html += `</div>`;
            });
            historyList.innerHTML = html;
        })
        .catch(error => {
            historyList.innerHTML = `<p class="error">Error loading history: ${error.message}</p>`;
        });
}

function exportReport(id) {
    window.location.href = `/export/${id}`;
}

function exportPdf(id) {
    window.location.href = `/export_pdf/${id}`;
}

function loadToAnalyzer(code) {
    // Set the code in the textarea
    const textArea = document.getElementById('codeInput');
    if (textArea) {
        textArea.value = code;
        // Switch to the 'paste' tab
        showTab('paste');
        // Scroll to top to ensure visibility
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function runEcbDemo() {
    fetch('/demo/ecb_image')
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                alert('Error: ' + data.error);
                return;
            }
            document.getElementById('ecb-demo-result').style.display = 'block';
            document.getElementById('ecb-image').src = 'data:image/png;base64,' + data.image_data;
            document.getElementById('ecb-explanation').innerText = data.explanation;
        })
        .catch(error => alert('Error running demo: ' + error.message));
}

function runCbcDemo() {
    fetch('/demo/cbc_image')
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                alert('Error: ' + data.error);
                return;
            }
            document.getElementById('cbc-demo-result').style.display = 'block';
            document.getElementById('cbc-image').src = 'data:image/png;base64,' + data.image_data;
            document.getElementById('cbc-explanation').innerText = data.explanation;
        })
        .catch(error => alert('Error running demo: ' + error.message));
}

function runBitFlipDemo() {
    fetch('/demo/bitflip')
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                alert('Error: ' + data.error);
                return;
            }
            document.getElementById('bitflip-demo-result').style.display = 'block';
            document.getElementById('bf-original').innerText = data.original;
            document.getElementById('bf-decrypted').innerText = data.decrypted;
            if (document.getElementById('bf-explanation')) {
                document.getElementById('bf-explanation').innerText = data.explanation;
            }
        })
        .catch(error => alert('Error running demo: ' + error.message));
}

function analyzeDemoCode() {
    const code = document.getElementById('demoCodeInput').value;
    const resultDiv = document.getElementById('demo-analysis-result');

    resultDiv.style.display = 'block';
    resultDiv.innerHTML = '<p style="text-align: center;">🔍 Analyzing demo code...</p>';

    fetch('/analyze', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code: code })
    })
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                resultDiv.innerHTML = `<p class="error">Error: ${data.error}</p>`;
            } else {
                let html = '<h5>Analysis Results:</h5>';
                html += `<p style="font-size: 0.9rem;"><strong>Detection:</strong> ${data.detection}</p>`;

                if (data.issues && data.issues.length > 0) {
                    data.issues.forEach(issue => {
                        html += `<div style="font-size: 0.85rem; padding: 10px; border-left: 3px solid #ef4444; background: rgba(239, 68, 68, 0.05); margin-top: 10px;">`;
                        html += `<strong>[${issue.severity}] ${issue.problem}</strong><br>${issue.explanation}`;
                        html += `</div>`;
                    });
                } else {
                    html += '<p class="success">✅ Code looks secure!</p>';
                }

                if (data.suggestions) {
                    html += `<div style="margin-top: 15px; font-size: 0.85rem; padding: 10px; background: rgba(0, 255, 136, 0.05); border-radius: 8px;">`;
                    html += `<strong>🤖 AI Suggestion:</strong><br>${data.suggestions.explanation.substring(0, 300)}...`;

                    if (data.suggestions.secure_code) {
                        html += `<div class="code-snippet" style="font-size: 11px; margin-top: 10px; border: 1px solid var(--primary-color);">`;
                        html += `<button class="copy-btn" style="padding: 2px 6px; font-size: 10px;" onclick="copyToClipboard(\`${data.suggestions.secure_code.replace(/`/g, '\\`')}\`)">Copy AI Fix</button>`;
                        html += `<pre>${data.suggestions.secure_code.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>`;
                        html += `</div>`;
                    }
                    html += `</div>`;
                }

                if (data.secure_snippets && Object.keys(data.secure_snippets).length > 0) {
                    html += '<h5 style="margin-top: 20px;">🛡️ Recommended Secure Patterns:</h5>';
                    Object.values(data.secure_snippets).forEach(snippet => {
                        html += `<div style="font-size: 0.85rem; margin-top: 10px; border-left: 3px solid #28a745; padding-left: 10px;">`;
                        html += `<strong>${snippet.title}</strong><br>${snippet.description}`;
                        html += `<div class="code-snippet" style="font-size: 11px; margin-top: 5px;">`;
                        html += `<button class="copy-btn" style="padding: 2px 6px; font-size: 10px;" onclick="copyToClipboard(\`${snippet.code.replace(/`/g, '\\`')}\`)">Copy</button>`;
                        html += `<pre>${snippet.code}</pre>`;
                        html += '</div></div>';
                    });
                }

                resultDiv.innerHTML = html;
            }
        })
        .catch(error => {
            resultDiv.innerHTML = `<p class="error">Error: ${error.message}</p>`;
        });
}
