const bcrypt = require('bcrypt');
const fs = require('fs/promises');
const path = require('path');
const { readJson, writeJson } = require('../utils/fileHelper');
const { sanitizeUser } = require('../middleware/authMiddleware');
const { uploadResumeToCloudinary } = require('../middleware/uploadMiddleware');

const USERS_FILE = path.join(__dirname, '..', 'data', 'users.json');

const findUserIndex = (users, name) =>
    users.findIndex((u) => u?.name?.toLowerCase() === name.toLowerCase());

const getUsers = (req, res) => {
    res.json(readJson(USERS_FILE).map(sanitizeUser));
};

const getUserByName = (req, res) => {
    const users = readJson(USERS_FILE);
    const index = findUserIndex(users, req.params.name);
    if (index === -1) return res.status(404).json({ error: 'User not found' });
    res.json(sanitizeUser(users[index]));
};

const getUsernames = (req, res) => {
    res.json(readJson(USERS_FILE).map((user) => user.name));
};

const addUser = async (req, res, next) => {
    try {
        const body = req.body;
        if (!body || !body.name) {
            return res.status(400).json({ error: 'User name and data are required' });
        }

        const users = readJson(USERS_FILE);
        const password = body.password
            ? await bcrypt.hash(body.password, 10)
            : await bcrypt.hash(process.env.PASSWORD || 'abc123', 10);
        console.log('[BCRYPT] New user hashed password:', password);

        const newUser = { id: Date.now(), ...body, password };
        users.push(newUser);
        writeJson(USERS_FILE, users);
        res.status(201).json(sanitizeUser(newUser));
    } catch (err) {
        next(err);
    }
};

const updateUser = async (req, res, next) => {
    try {
        const users = readJson(USERS_FILE);
        const index = findUserIndex(users, req.params.name);
        if (index === -1) return res.status(404).json({ error: 'User not found' });

        const updates = { ...req.body };
        if (updates.password) {
            updates.password = await bcrypt.hash(updates.password, 10);
            console.log('[BCRYPT] Updated user hashed password:', updates.password);
        }

        users[index] = { ...users[index], ...updates, id: users[index].id };
        writeJson(USERS_FILE, users);
        res.json(sanitizeUser(users[index]));
    } catch (err) {
        next(err);
    }
};

const deleteUser = (req, res) => {
    const users = readJson(USERS_FILE);
    const index = findUserIndex(users, req.params.name);
    if (index === -1) return res.status(404).json({ error: 'User not found' });
    const [removed] = users.splice(index, 1);
    writeJson(USERS_FILE, users);
    res.json({ deleted: sanitizeUser(removed) });
};

const uploadResume = async (req, res, next) => {
    if (!req.file) {
        return res.status(400).json({ error: 'Please upload a resume PDF file' });
    }
    try {
        const users = readJson(USERS_FILE);
        const index = findUserIndex(users, req.params.name);
        if (index === -1) return res.status(404).json({ error: 'User not found' });

        const result = await uploadResumeToCloudinary(req.file.path);
        console.log('[CLOUDINARY] Resume uploaded:', result);
        users[index].resume = {
            fileName: req.file.originalname,
            url: result.secure_url,
            publicId: result.public_id,
            mimeType: req.file.mimetype,
            size: req.file.size,
            uploadedAt: new Date().toISOString(),
        };
        writeJson(USERS_FILE, users);
        res.status(200).json({
            message: 'Resume uploaded successfully',
            resume: users[index].resume,
            user: sanitizeUser(users[index]),
        });
    } catch (err) {
        next(err);
    } finally {
        await fs.unlink(req.file.path).catch(() => {});
    }
};

module.exports = {
    getUsers,
    getUserByName,
    getUsernames,
    addUser,
    updateUser,
    deleteUser,
    uploadResume,
};
