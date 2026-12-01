//import required dependencies
const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
require('dotenv').config({path: './variables.env'});
const { connectDB } = require('./db');

//initialise express
const app = express();

//import routes
const jobRoutes = require('./routes/jobRoutes');

//connect to database
connectDB(process.env.MONGO_DB);

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use('/jobs', jobRoutes);

app.get('/', (req, res) => {
    res.send(index.html);
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});