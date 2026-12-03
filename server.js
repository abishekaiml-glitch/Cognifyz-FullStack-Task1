const express = require('express');

const app = express();

const PORT = 3000;

// Configure EJS as the template engine
app.set('view engine', 'ejs');

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// GET route - Display registration form
app.get('/', (req, res) => {
    res.render('index');
});

// POST route - Handle form submission
app.post('/submit', (req, res) => {

    const { name, email, college, course } = req.body;

    // Display submitted details in success page
    res.render('success', {
        name: name,
        email: email,
        college: college,
        course: course
    });

});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});