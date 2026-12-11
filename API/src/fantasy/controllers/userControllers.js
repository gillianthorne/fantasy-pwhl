
const User = require('../models/userModel.js');

const loginUser = async (req, res) => {
    const { credential, password } = req.body;

    try {
        const user = await User.getUserByCredentials(credential, password);
        res.status(200).json({ message: 'Login successful', user });
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
};

module.exports = {
    loginUser,
};