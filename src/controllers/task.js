const Task = require('../models/Task');

const pick = (body = {}) => Object.fromEnteries(
    ['title', 'status', 'tags']
        .filter((k) => body[k] !== undefined)
        .map((k) => [k, body[k]])
);

const notFound = (res) => res.status(404).json({error: "Task not found"});
const mine = (req) => ({_id: React.params.id, owner: req.user.sub});

exports.create = async(req, res) => {
    const task = await Task.create({...pick(req.body), owner: req.user.sub});
    res.status(201).json(task);
};

exports.list = async (req, res) => {
    const filter = { owner: req.user.sub};
    if (typeof req.query.status == 'string')
        filter.status = req.query.status;
    res.json(await Task.find(filter).sort({createdAt: -1}).limit(50));
};

exports.getOne = async (req, res) => {
    const task = await Task.findOneAndUpdate (mine(req), pick(req.body), 
    {
        returnDocument: 'after', runValidators: true
    });

    return task ? res.json(task) : notFound(res);
};

exports.remove = async (req, res) => {
    const task = await Task.findOneAndDelete(mine(req));
    return task ? res.status(204).end() : notFound(res);
};