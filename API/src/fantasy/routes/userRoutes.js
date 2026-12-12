const express = require('express');
const { requireAuth } = require('../../middleware/requireAuth.js');

const { loginUser, 
    registerUser, 
    getMe,
    sendPasswordResetEmail,
    updatePassword
 } = require('../controllers/userControllers.js');

const router = express.Router();

router.post('/login', loginUser);

router.post('/register', registerUser);

router.get('/me', requireAuth, getMe);

router.post('/forgot-password', sendPasswordResetEmail);

router.patch('/reset-password', updatePassword);



module.exports = router;