const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');

const apiRouterV1 = require('./routes/apiRouterV1');

const mongoose = require('mongoose');

const app = express();


main().catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/Games');
}

// Middlewares
app.use(logger('dev')); // morgan
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Rotas
app.use('/api/v1', apiRouterV1);

// Tratamento de erro 404 (Caso nenhuma rota acima coincida)
app.use((req, res) => {
    res.status(404).json({ status: 404, message: `Resource not found: ${req.originalUrl}` });
});

module.exports = app;
