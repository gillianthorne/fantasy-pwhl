const pool = require('../../config/db.js');
const bcrypt = require('bcryptjs');

class User {
    // constructor to initialize the User object with id, name, and email
    constructor(name, email, password) {
        this.name = name;
        this.email = email;
        this.password = password;
    }

    // Create a new user
    static async createUser(
        username, 
        email, 
        password
    ) {

        // encrypt the password before saving to the database
        const salt = await bcrypt.genSalt(10);
        password = await bcrypt.hash(password, salt);

        // save the user to the database
        const query = 'INSERT INTO pwhlfantasy.users (username, email, password) VALUES (?, ?, ?)';
        const result = await pool.query(query, [username, email, password]);
        return result;
    }

    static async getUserByCredentials(credential, password) {
        // check if the credential is an email or username
        const query = 'SELECT * FROM pwhlfantasy.users WHERE email = ? OR username = ?';
        console.log(credential);

        const result = await pool.query(query, [credential, credential]);

        console.log(result);
        if (result.length === 0) {
            // throw an error with status code 404 if the user is not found
            throw new Error('User not found', { statusCode: 404 });
        }
        console.log(result[0]);
        const isMatch = await bcrypt.compare(password, result[0].password_hash);
        if (!isMatch) {
            // throw an error with status code 401 if the password is invalid
            throw new Error('Invalid password', { statusCode: 401 });
        }
        return result[0];
    }

    static async getMe(userId) {
        const query = 'SELECT * FROM pwhlfantasy.users WHERE id = ?';
        const result = await pool.query(query, [userId]);
        if (result.length === 0) {
            // throw an error with status code 404 if the user is not found
            throw new Error('User not found', { statusCode: 404 });
        }
        return result[0];
    }
}

module.exports = User;