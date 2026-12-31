const express = require('express');
const helmet = require('helmet');

const app = express();
app.use(helmet());
app.use(express.json({limit: '10kb'}));
app.use('/api', require('./router'));
app.use(require(('./middleware/error')));

module.exports = app;