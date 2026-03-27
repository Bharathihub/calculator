let statusElement = document.getElementById('status');
let resultSection = document.getElementById('resultSection');
let resultDisplay = document.getElementById('result');

function updateStatus(message, type = 'success') {
    statusElement.textContent = message;
    statusElement.className = `status ${type}`;
}

function setFormDisabled(disabled) {
    const form = document.querySelector('.calculator-form');
    const inputs = form.querySelectorAll('input, select, button');
    inputs.forEach(input => {
        input.disabled = disabled;
    });
}

function showResult(result) {
    resultDisplay.textContent = result;
    resultSection.style.display = 'block';
}

function hideResult() {
    resultSection.style.display = 'none';
}

async function calculate(event) {
    event.preventDefault();
    
    const firstNumber = document.getElementById('firstNumber').value;
    const operation = document.getElementById('operation').value;
    const secondNumber = document.getElementById('secondNumber').value;
    
    // Validate inputs
    if (!firstNumber || !operation || !secondNumber) {
        updateStatus('Please fill in all fields', 'error');
        return;
    }
    
    // Create expression
    const expression = `${firstNumber}${operation}${secondNumber}`;
    
    try {
        // Show loading state
        updateStatus('Calculating...', 'loading');
        setFormDisabled(true);
        hideResult();
        
        const response = await fetch('/api/calculate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ expression: expression })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showResult(data.result);
            updateStatus('Calculation complete');
        } else {
            updateStatus(data.error || 'Calculation failed', 'error');
            hideResult();
        }
        
    } catch (error) {
        console.error('Network error:', error);
        updateStatus('Network error - check connection', 'error');
        hideResult();
    } finally {
        setFormDisabled(false);
    }
}

// Clear form when inputs change
document.getElementById('firstNumber').addEventListener('input', hideResult);
document.getElementById('operation').addEventListener('change', hideResult);
document.getElementById('secondNumber').addEventListener('input', hideResult);

// Check server health on load
async function checkHealth() {
    try {
        const response = await fetch('/api/health');
        if (response.ok) {
            updateStatus('Connected');
        } else {
            updateStatus('Server error', 'error');
        }
    } catch (error) {
        updateStatus('Connection failed', 'error');
    }
}

// Initialize
checkHealth();