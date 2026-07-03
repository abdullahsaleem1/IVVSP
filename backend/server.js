import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';

// Load env vars FIRST, then validate
dotenv.config();
import('./src/config/env.js'); // Validates required vars — fails fast if missing

import connectDB from './src/config/db.js';
import authRoutes from './src/routes/auth.routes.js';

connectDB();

const app = express();

// Allow requests from web dashboard (dev) and any local Expo Go IP
app.use(cors({
    origin: [
        'http://localhost:5173',   // Vite dev server
        'http://localhost:3000',   // CRA fallback
        /^http:\/\/192\.168\./,    // Local network (Expo Go)
        /^http:\/\/10\./,          // Local network alt range
    ],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/auth', authRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'IVVSP Backend Running ✅', timestamp: new Date() });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));