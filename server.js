const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// 1. Serve static files (CSS, JS, Images) automatically from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// 2. Handle the root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 3. Fallback for 404 errors
app.use((req, res) => {
    res.status(404).send('<h1>404 Page Not Found</h1>');
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});