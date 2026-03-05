const express = require('express');
const app = express();
const authMiddleware = require('./middleware/authMiddleware');
const cors = require('cors');

const corsOptions = {
    origin: ['http://localhost:3000', 'http://localhost:4000'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'DNT'],
    credentials: true
};

// Gestione preflight per tutte le rotte PRIMA di qualsiasi middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/lists', authMiddleware, require('./routes/listRoutes'));
app.use('/api/todos', authMiddleware, require('./routes/todoRoutes'));





app.get('/', (req, res) => {
    res.json({message: "'app.js is working"});
});

const port = 4000;
app.listen(port, () => {
    console.log("listening port "+ port);
});
