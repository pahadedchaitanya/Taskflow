const express = require('express');
const Task = require('./models/Task');
require('./models/User');

const app = express();
app.use(express.json());

app.get('api/tasks', async(req, res) => {
    const tasks = await Task.find().populate('owner', 'name');
    res.json(tasks);
});

module.exports = app;