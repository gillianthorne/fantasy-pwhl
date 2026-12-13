const express = require('express');
const { requireAuth, requireOptionalAuth } = require('../../middleware/requireAuth.js');

const { loginUser, 
    registerUser, 
    getMe,
    sendPasswordResetEmail,
    updatePassword,
    logout
 } = require('../controllers/userControllers.js');

const router = express.Router();

router.post('/login', loginUser);

router.post('/register', registerUser);

router.get('/me', requireAuth, getMe);

router.post('/forgot-password', sendPasswordResetEmail);

router.patch('/reset-password', updatePassword);

// i'm using requireOptionalAuth middleware here because the user may not be logged in 
// when they try to log out, but that doesn't matter in terms 
router.post('/logout', requireOptionalAuth, logout);

module.exports = router;