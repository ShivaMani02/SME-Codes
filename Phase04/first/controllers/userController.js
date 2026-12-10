const path = require('path');
const { readJson, writeJson } = require('../utils/fileHelper');

const USERS_FILE = path.join(__dirname, '..', 'data.json');

const findUserIndex = (users, name) =>
    users.findIndex((u) => u.name.toLowerCase() === name.toLowerCase());

const getUsers = (req, res) => {
    res.json(readJson(USERS_FILE));
};

const getUserByName = (req, res) => {
    const users = readJson(USERS_FILE);
    const index = findUserIndex(users, req.params.name);
    if (index === -1) return res.status(404).json({ error: 'User not found' });
    res.json(users[index]);
};

const getUsernames = (req, res) => {
    res.json(readJson(USERS_FILE).map((user) => user.name));
};

const addUser = (req, res) => {
    const newUser = req.body;
    if (!newUser || !Object.keys(newUser).length) {
        return res.status(400).json({ error: 'User data is required' });
    }
    const users = readJson(USERS_FILE);
    users.push(newUser);
    writeJson(USERS_FILE, users);
    res.status(201).json(newUser);
};

const updateUser = (req, res) => {
    const users = readJson(USERS_FILE);
    const index = findUserIndex(users, req.params.name);
    if (index === -1) return res.status(404).json({ error: 'User not found' });
    users[index] = { ...users[index], ...req.body };
    writeJson(USERS_FILE, users);
    res.json(users[index]);
};

const deleteUser = (req, res) => {
    const users = readJson(USERS_FILE);
    const index = findUserIndex(users, req.params.name);
    if (index === -1) return res.status(404).json({ error: 'User not found' });
    const [removed] = users.splice(index, 1);
    writeJson(USERS_FILE, users);
    res.json({ deleted: removed });
};

module.exports = {
    getUsers,
    getUserByName,
    getUsernames,
    addUser,
    updateUser,
    deleteUser,
};
