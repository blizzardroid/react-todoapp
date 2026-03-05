const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { successResponse, errorResponse } = require('../utils/responseHelper');

// POST Register - Registrazione nuovo utente
exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validazione campi obbligatori
        if (!name || !email || !password) {
            return errorResponse(res, 'Nome, email e password sono obbligatori', 400);
        }

        // Verifica se l'email esiste già
        const existingUser = await User.findByEmail(email);
        if (existingUser) {
            return errorResponse(res, 'Email già registrata', 409);
        }

        // Crea utente (la password viene hashata nel model)
        const newUser = await User.create({ name, email, password });

        // Genera token JWT
        const token = jwt.sign({ id: newUser.id }, process.env.JWT_SECRET, { expiresIn: parseInt(process.env.JWT_TTL) });
        const expiryDate = new Date(Date.now() + parseInt(process.env.JWT_TTL) * 1000);

        return successResponse(res, { token, expires: expiryDate, user: newUser }, 'Utente registrato con successo', 201);
    } catch (err) {
        console.error(err);
        return errorResponse(res, 'Errore nella registrazione dell\'utente', 500, { details: err.message });
    }
};

// POST Login - Autenticazione utente
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validazione campi obbligatori
        if (!email || !password) {
            return errorResponse(res, 'Email e password sono obbligatori', 400);
        }

        // Cerca utente per email (con password per verifica)
        const user = await User.findByEmail(email);
        if (!user) {
            return errorResponse(res, 'Credenziali non valide', 401);
        }

        // Verifica password hash
        const isPasswordValid = await User.verifyPassword(password, user.password);
        if (!isPasswordValid) {
            return errorResponse(res, 'Credenziali non valide', 401);
        }

        // Genera token JWT
        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: parseInt(process.env.JWT_TTL) });
        const expiryDate = new Date(Date.now() + parseInt(process.env.JWT_TTL) * 1000);

        // Rimuovi password dalla risposta
        delete user.password;

        return successResponse(res, { token, expires: expiryDate, user }, 'Login effettuato con successo');
    } catch (err) {
        console.error(err);
        return errorResponse(res, 'Errore durante il login', 500, { details: err.message });
    }
};



