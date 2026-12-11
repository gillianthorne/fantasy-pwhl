const pool = require('../../config/db.js');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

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

        // first check if the user already exists in the database
        const query1 = 'SELECT * FROM pwhlfantasy.users WHERE email = ? OR username = ?';
        const result1 = await pool.query(query1, [email, username]);

        console.log(result1);

        if (result1[0].length > 0) {
            // throw an error with status code 409 if the user already exists
            throw new Error('User already exists', { statusCode: 409 });
        }

        // encrypt the password before saving to the database
        const salt = await bcrypt.genSalt(10);
        password = await bcrypt.hash(password, salt);

        // create an api hash for the user to use for authentication using sha256
        const apiHash = crypto.createHash('sha256').update(email + password).digest('hex');
        
        // save the user to the database
        const query2 = 'INSERT INTO pwhlfantasy.users (username, email, password_hash, api_hash) VALUES (?, ?, ?, ?)';
        const result2 = await pool.query(query2, [username, email, password, apiHash]);
        console.log(result2);
        return result2;
    }

    static async getUserByCredentials(credential, password) {
        // check if the credential is an email or username
        const query = 'SELECT * FROM pwhlfantasy.users WHERE email = ? OR username = ?';
        console.log(credential);

        const result = await pool.query(query, [credential, credential]);

        console.log(result);
        if (result.length === 0) {
            // throw an error with status code 404 if the user is not found
            throw new Error('Login credentials are invalid', { statusCode: 404 });
        }

        const isMatch = await bcrypt.compare(password, result[0][0].password_hash);

        if (!isMatch) {
            // throw an error with status code 401 if the password is invalid
            throw new Error('Login credentials are invalid', { statusCode: 401 });
        }
        return result[0][0];
    }

    static async getMe(userId) {
        const query = 'SELECT * FROM pwhlfantasy.users WHERE id = ?';
        const result = await pool.query(query, [userId]);
        if (result.length === 0) {
            // throw an error with status code 404 if the user is not found
            throw new Error('User not found', { statusCode: 404 });
        }
        return result[0][0];
    }

    static async getUserByEmail(email) {
        const query = 'SELECT * FROM pwhlfantasy.users WHERE email = ?';
        const result = await pool.query(query, [email]);
        if (result.length === 0) {
            // throw an error with status code 404 if the user is not found
            throw new Error('User not found', { statusCode: 404 });
        }
        return result[0][0];
    }

    static async updatePassword(credential, newPassword) {
        // encrypt the new password before updating the database
        const salt = await bcrypt.genSalt(10);
        newPassword = await bcrypt.hash(newPassword, salt);

        // update the user's password in the database
        const query = 'UPDATE pwhlfantasy.users SET password_hash = ? WHERE email = ? OR username = ?';
        const result = await pool.query(query, [newPassword, credential, credential]);

        if (result.affectedRows === 0) {
            // throw an error with status code 404 if the user is not found
            throw new Error('User not found', { statusCode: 404 });
        }

        return result;
    }
}

module.exports = User;