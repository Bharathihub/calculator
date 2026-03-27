const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files (CSS, JS, images)
app.use(express.static(path.join(__dirname, 'public')));

// Parse JSON bodies
app.use(express.json());

// Serve the main calculator page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// API endpoint for calculations
app.post('/api/calculate', (req, res) => {
    try {
        const { expression } = req.body;
        
        if (!expression) {
            return res.status(400).json({ error: 'Expression is required' });
        }

        // Validate expression - only allow numbers, operators, and decimal points
        const validExpression = /^[0-9+\-*/.() ]+$/.test(expression);
        if (!validExpression) {
            return res.status(400).json({ error: 'Invalid expression' });
        }

        // Replace × with * for evaluation
        const cleanExpression = expression.replace(/×/g, '*');
        
        // Validate that expression doesn't end with an operator
        if (/[+\-*/]$/.test(cleanExpression)) {
            return res.status(400).json({ error: 'Expression cannot end with an operator' });
        }

        // Use Function constructor for safer evaluation
        const result = Function('"use strict"; return (' + cleanExpression + ')')();
        
        if (!isFinite(result)) {
            return res.status(400).json({ error: 'Invalid calculation result' });
        }

        // Format the result to avoid floating point precision issues
        const formattedResult = parseFloat(result.toFixed(10));
        
        res.json({ 
            expression: expression,
            result: formattedResult 
        });
        
    } catch (error) {
        console.error('Calculation error:', error);
        res.status(400).json({ error: 'Invalid expression' });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

// For Vercel deployment
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`🚀 Calculator server running on http://localhost:${PORT}`);
        console.log(`📊 Health check available at http://localhost:${PORT}/api/health`);
    });
}

// Export for Vercel
module.exports = app;