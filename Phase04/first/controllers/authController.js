const bcrypt = require('bcrypt');
const path = require('path');
const { readJson, writeJson } = require('../utils/fileHelper');
const { createToken, sanitizeUser } = require('../middleware/authMiddleware');

const USERS_FILE = path.join(__dirname, '..', 'data', 'users.json');

// POST /auth/register -> hash password with bcrypt, save user, and return token
const register = async (req, res, next) => {
    try {
        const { name, email, password, role = 'User' } = req.body || {};
        if (!name || !email || !password) {
            return res.status(400).json({ error: 'Name, email, and password are required' });
        }

        const users = readJson(USERS_FILE);
        const exists = users.some(
            (u) =>
                u.name.toLowerCase() === name.toLowerCase() ||
                u.email?.toLowerCase() === email.toLowerCase()
        );
        if (exists) {
            return res.status(409).json({ error: 'User with this name or email already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        console.log('[BCRYPT] Register hashed password:', hashedPassword);
        const newUser = {
            id: Date.now(),
            name,
            role,
            email,
            password: hashedPassword,
        };

        users.push(newUser);
        writeJson(USERS_FILE, users);

        const safeUser = sanitizeUser(newUser);
        const token = createToken(safeUser);
        res.status(201).json({ message: 'User registered', token, user: safeUser });
    } catch (err) {
        next(err);
    }
};

// POST /auth/login -> verify password with bcrypt and send back a signed token
const login = async (req, res, next) => {
    try {
        const { name, password } = req.body || {};
        if (!name || !password) {
            return res.status(400).json({ error: 'Name and password are required' });
        }

        const users = readJson(USERS_FILE);
        const user = users.find((u) => u?.name?.toLowerCase() === name.toLowerCase());
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        console.log('[BCRYPT] Stored password hash:', user.password);
        const isMatch = user.password
            ? await bcrypt.compare(password, user.password)
            : password === (process.env.PASSWORD || 'abc123');
        console.log('[BCRYPT] Password match result:', isMatch);

        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid password' });
        }

        const safeUser = sanitizeUser(user);
        const token = createToken(safeUser);
        res.json({ message: 'Login successful', token, user: safeUser });
    } catch (err) {
        next(err);
    }
};

// GET /auth/me -> protected route that reads req.user set by authMiddleware
const getMe = (req, res) => {
    res.json({ user: req.user });
};

module.exports = { register, login, getMe };
