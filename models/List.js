const pool = require('../config/db');

class List {
    static async create(name, userId) {
        try {
            const [result] = await pool.query(
                'INSERT INTO lists (name, user_id, created_at) VALUES (?, ?, NOW())',
                [name, userId]
            );
            console.log('Result della INSERT:', result);

            const newId = result.insertId;
            console.log('ID appena creato:', newId);

            const [rows] = await pool.query(
                'SELECT * FROM lists WHERE id = ?',
                [newId]
            );

            if (rows.length === 0) {
                console.error('Nessuna lista trovata con l\'ID appena creato:', newId);
                return null;
            }

            console.log('Lista appena creata:', rows);
            return rows[0];
        } catch (error) {
            console.error('Errore durante la creazione della lista:', error);
            throw error;
        }
    }

    static async findById(id) {
        const [rows] = await pool.query(
            'SELECT * FROM lists WHERE id = ?',
            [id]
        );
        return rows[0] || null;
    }

    static async update(id, data) {
        const { name } = data;
        await pool.query(
            'UPDATE lists SET name = ?, updated_at = NOW() WHERE id = ?',
            [name, id]
        );
        return this.findById(id);
    }

    static async remove(id) {
        await pool.query(
            'DELETE FROM lists WHERE id = ?',
            [id]
        );
        return true;
    }

    static async findAllByUserId(userId) {
        const [rows] = await pool.query(
            'SELECT * FROM lists WHERE user_id = ?',
            [userId]
        );
        return rows;
    }
}

module.exports = List;
