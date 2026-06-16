import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';

import Connection from './database/db.js';
import Route from './routes/route.js';

const app = express();

// Middleware first
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes after middleware
app.use('/', Route);

Connection();

const PORT = 8000;

app.listen(PORT, () => {
    console.log(`Server is running successfully on port ${PORT}`);
});