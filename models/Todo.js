const pool = require('../config/db');

class Todo {
    static async create(data) {
        const { name, listId, duedate = null, completed = 0 } = data;
        const [result] = await pool.query(
            'INSERT INTO todos (name, list_id, duedate, completed, created_at) VALUES (?, ?, ?, ?, NOW())',
            [name, listId, duedate, completed]
        );
        return this.findById(result.insertId);
    }

    static async findById(id) {
        const [rows] = await pool.query(
            'SELECT * FROM todos WHERE id = ?',
            [id]
        );
        return rows[0] || null;
    }

    static async update(id, data) {
        const { name = null, duedate = null, completed = null } = data;
        await pool.query(
            'UPDATE todos SET name = COALESCE(?, name), duedate = COALESCE(?, duedate), completed = COALESCE(?, completed), updated_at = NOW() WHERE id = ?',
            [name, duedate, completed, id]
        );
        return this.findById(id);
    }

    static async remove(id) {
        await pool.query(
            'DELETE FROM todos WHERE id = ?',
            [id]
        );
        return true;
    }

    static async findAllByListId(listId) {
        const [rows] = await pool.query(
            'SELECT * FROM todos WHERE list_id = ?',
            [listId]
        );
        return rows;
    }

    // Verifica se il todo appartiene all'utente tramite la lista
    static async verifyOwnership(todoId, userId) {
        const [rows] = await pool.query(
            `SELECT t.* FROM todos t
             JOIN lists l ON t.list_id = l.id
             WHERE t.id = ? AND l.user_id = ?`,
            [todoId, userId]
        );
        return rows[0] || null;
    }
}

module.exports = Todo;
