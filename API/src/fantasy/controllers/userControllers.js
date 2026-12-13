
const User = require('../models/userModel.js');
const jwt = require('jsonwebtoken');

const loginUser = async (req, res) => {
    const { credential, password } = req.body;

    try {
        const user = await User.getUserByCredentials(credential, password);

        // generate a JWT token for the user
        const token = jwt.sign({
            id: user.id,
            username: user.username,
            email: user.email
        }, process.env.JWT_SECRET, { expiresIn: '1h' });

        // set the token in a cookie
        res.cookie('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production' });

        // return the user object and token in the response
        res.status(200).json({ message: 'Login successful', user, token });
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
};

const registerUser = async (req, res) => {
    const { username, email, password } = req.body;

    try {
        const user = await User.createUser(username, email, password);
        res.status(201).json({ message: 'User registered successfully', user });
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
};

// this function is not usable yet, i am going to create most routes BEFORE authentication
const getMe = async (req, res) => {
    const userId = req.user.id; 

    try {
        const user = await User.getMe(userId);
        res.status(200).json({ message: 'User retrieved successfully', user });
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
};

// this will be used to send a password reset email to the user, but i will implement this later
const sendPasswordResetEmail = async (req, res) => {
    const { email } = req.body;

    try {
        const user = await User.getUserByEmail(email);

        // Here I would implement the logic to send a password reset email
        res.status(200).json({ message: 'Password reset email sent successfully', user });
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
};

// for now this is just a basic implementation of password reset, but i want to implement one
// where the user can reset their password by clicking a link in their email, but for now this 
// is just a basic implementation. 
const updatePassword = async (req, res) => {
    const { credential, newPassword } = req.body;

    try {
        const updatedUser = await User.updatePassword(credential, newPassword);

        res.status(200).json({ message: 'Password updated successfully', updatedUser });
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
};

const logout = async (req, res) => {
    try {
        const userId = req.user.id; // get user_id from request if user is logged in
    } catch (error) {
        // if the user is not logged in, we can just set a 200 status because the user is already logged out
        res.status(200).json({ message: 'User logged out successfully' });
    }

    try {
        const result = await User.logoutUser(userId);
        res.status(200).json({ message: 'User logged out successfully', result });
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
};

module.exports = {
    loginUser,
    registerUser,
    getMe,
    sendPasswordResetEmail,
    updatePassword,
    logout
};
