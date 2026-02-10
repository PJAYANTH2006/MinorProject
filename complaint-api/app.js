const express = require('express');
const path = require('path');
const complaintRoutes = require('./routes/complaint.routes');
const loggerMiddleware = require('./middleware/logger.middleware');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(loggerMiddleware);


app.use(express.static(path.join(__dirname, 'public')));


app.use('/', complaintRoutes);

module.exports = app;
