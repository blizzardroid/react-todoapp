const pool = require('../config/db');
const bcrypt = require('bcrypt');

class User {
    static async create(data) {
        const { name, email, password } = data;
        // Hash della password con salt 10
        const hashedPassword = await bcrypt.hash(password, 10);

        const [result] = await pool.query(
            'INSERT INTO users (name, email, password, created_at) VALUES (?, ?, ?, NOW())',
            [name, email, hashedPassword]
        );
        return this.findById(result.insertId);
    }

    static async findById(id) {
        const [rows] = await pool.query(
            'SELECT id, name, email, email_verified_at, created_at, updated_at FROM users WHERE id = ?',
            [id]
        );
        return rows[0] || null;
    }

    static async findByEmail(email) {
        const [rows] = await pool.query(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );
        return rows[0] || null;
    }

    static async update(id, data) {
        const { name = null, email = null, password = null } = data;
        let hashedPassword = null;

        // Hash della nuova password se fornita
        if (password) {
            hashedPassword = await bcrypt.hash(password, 10);
        }

        await pool.query(
            'UPDATE users SET name = COALESCE(?, name), email = COALESCE(?, email), password = COALESCE(?, password), updated_at = NOW() WHERE id = ?',
            [name, email, hashedPassword, id]
        );
        return this.findById(id);
    }

    static async remove(id) {
        await pool.query(
            'DELETE FROM users WHERE id = ?',
            [id]
        );
        return true;
    }

    static async getAll() {
        const [rows] = await pool.query(
            'SELECT id, name, email, email_verified_at, created_at, updated_at FROM users'
        );
        return rows;
    }

    // Metodo per verificare la password
    static async verifyPassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }
}

module.exports = User;

