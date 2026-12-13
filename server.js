
const express = require('express');

const app = express();

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// GET route
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BMI Calculator</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container">
                <h1>BMI Calculator</h1>
                <p class="subtitle">Check your Body Mass Index</p>

                <form action="/calculate-bmi" method="POST">
                    <label>Weight (kg):</label>
                    <input type="number" name="weight"
                           step="any" min="0.01" required>

                    <label>Height (m):</label>
                    <input type="number" name="height"
                           step="any" min="0.01" required>

                    <button type="submit">Calculate BMI</button>
                </form>
            </div>
        </body>
        </html>
    `);
});

// POST route
app.post('/calculate-bmi', (req, res) => {

    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    // Validation
    if (
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        return res.send('Invalid weight or height. Please enter positive numbers.');
    }

    // BMI calculation
    const bmi = weight / (height * height);

    // BMI category
    let category;

    if (bmi < 18.5) {
        category = 'Underweight';
    } else if (bmi >= 18.5 && bmi < 24.9) {
        category = 'Normal weight';
    } else if (bmi >= 25 && bmi < 29.9) {
        category = 'Overweight';
    } else if (bmi >= 30) {
        category = 'Obese';
    } else {
        category = 'Category not specified';
    }

    // Result color
    let resultClass;

    if (category === 'Underweight') {
        resultClass = 'underweight';
    } else if (category === 'Normal weight') {
        resultClass = 'normal';
    } else if (category === 'Overweight') {
        resultClass = 'overweight';
    } else if (category === 'Obese') {
        resultClass = 'obese';
    } else {
        resultClass = '';
    }

    // Display result
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BMI Result</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container">
                <h1>Your BMI Result</h1>

                <div class="result ${resultClass}">
                    <h2>${bmi.toFixed(2)}</h2>
                    <p>Category: ${category}</p>
                </div>

                <a class="back-link" href="/">Calculate again</a>
            </div>
        </body>
        </html>
    `);
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
