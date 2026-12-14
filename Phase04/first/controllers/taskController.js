const path = require('path');
const { readJson, writeJson } = require('../utils/fileHelper');

const TASKS_FILE = path.join(__dirname, '..', 'tasks.json');

const getTasks = (req, res) => {
    res.json(readJson(TASKS_FILE));
};

const addTask = (req, res) => {
    try {
        if (!req.body) {
            return res.status(400).json({ error: 'Body is required' });
        }
        const { title } = req.body;
        if (!title) return res.status(400).json({ error: 'Task title is required' });
        const tasks = readJson(TASKS_FILE);
        const newTask = { id: Date.now(), title, done: false };
        tasks.push(newTask);
        writeJson(TASKS_FILE, tasks);
        res.status(201).json(newTask);
    }
    catch (err) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

const updateTask = (req, res) => {
    try {
        const tasks = readJson(TASKS_FILE);
        const index = tasks.findIndex((t) => t.id === Number(req.params.id));
        if (index === -1) return res.status(404).json({ error: 'Task not found' });
        tasks[index] = { ...tasks[index], ...req.body, id: tasks[index].id };
        writeJson(TASKS_FILE, tasks);
        res.json(tasks[index]);
    }
    catch (err) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

const deleteTask = (req, res) => {
    const tasks = readJson(TASKS_FILE);
    const index = tasks.findIndex((t) => t.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Task not found' });
    const deletedTask = tasks.splice(index, 1)[0];
    writeJson(TASKS_FILE, tasks);
    res.json(deletedTask);
};

module.exports = { getTasks, addTask, updateTask, deleteTask };
