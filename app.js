require('dotenv').config();
const express = require('express');
const router = require('./routes/router.js');
const app = express();
const path = require('path');

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Middleware to parse URL-encoded bodies (from HTML forms)
app.use(express.urlencoded({ extended: true }));

app.use('/', router);

const PORT = process.env.PORT || 5000;
app.listen(PORT, (error) => {
    if (error) {
        throw error;
    }
    console.log(`My first express app, listening on port ${PORT}`);
})