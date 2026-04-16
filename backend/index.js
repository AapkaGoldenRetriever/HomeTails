const express = require('express');
const path = require('path');
const connectDB = require('./db');
require('dotenv').config({ path: __dirname + '/.env' });

const PORT = process.env.PORT || 3000;
const app = express();

// Connect to Database
connectDB();

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    next();
});

// Routes
const router = require('./router');
app.use('/api', router);

// ===== VIEW ROUTES =====
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'index.html'));
});

app.get('/register', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'register.html'));
});

// Pets view
app.get('/pets', async (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'pets.html'));
});

// Pet details view
app.get('/pet-details/:id', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'pet-details.html'));
});

// Stories view
app.get('/stories', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'stories.html'));
});

// Advice view
app.get('/advice', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'advice.html'));
});

// About view
app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'about.html'));
});

// Contact view
app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'contact.html'));
});

// Favorites view
app.get('/favorites', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'favorites.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

