const express = require('express');
const { authMiddleware } = require('../middleware/authMiddleware');
const {
    getUsers,
    getUserByName,
    getUsernames,
    addUser,
    updateUser,
    deleteUser,
} = require('../controllers/userController');

const router = express.Router();

router.get('/', getUsers);
router.get('/names', getUsernames);
router.get('/:name', getUserByName);
router.post('/', authMiddleware, addUser);
router.put('/:name', authMiddleware, updateUser);
router.delete('/:name', authMiddleware, deleteUser);

module.exports = router;
