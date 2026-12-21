const express = require('express');
const { authMiddleware } = require('../middleware/authMiddleware');
const { upload } = require('../middleware/uploadMiddleware');
const {
    getUsers,
    getUserByName,
    getUsernames,
    addUser,
    updateUser,
    deleteUser,
    uploadResume,
} = require('../controllers/userController');

const router = express.Router();

router.get('/', getUsers);
router.get('/names', getUsernames);
router.get('/:name', getUserByName);
router.post('/', authMiddleware, addUser);
router.post('/:name/resume', authMiddleware, upload.single('resume'), uploadResume);
router.put('/:name', authMiddleware, updateUser);
router.delete('/:name', authMiddleware, deleteUser);

module.exports = router;
