// Risposta di successo standardizzata
exports.successResponse = (res, data = null, message = 'Operazione completata con successo', statusCode = 200) => {
    return res.status(statusCode).json({
        success: true,
        data,
        message
    });
};

// Risposta di errore standardizzata
exports.errorResponse = (res, message = 'Si è verificato un errore', statusCode = 500, error = {}) => {
    return res.status(statusCode).json({
        success: false,
        message,
        error
    });
};

