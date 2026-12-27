import express from 'express';

import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './utils/db.js';
import userRoute from './routes/user.route.js';
import companyRoute from './routes/company.route.js';
import jobRoute from './routes/job.route.js';
import applicationRoute from './routes/application.route.js';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dns from 'node:dns';

dotenv.config({ path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../.env') });
dotenv.config({ path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '.env') });
dns.setServers(['1.1.1.1', '8.8.8.8']);
const app = express();
const backendDirectory = path.dirname(fileURLToPath(import.meta.url));


//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
const corsOptions = {
    origin: [
        'http://localhost:5173',
        'http://127.0.0.1:5173',
        'http://localhost:5174',
        'http://127.0.0.1:5174',
        'https://career-connect-ddxr.onrender.com'
    ],
    credentials: true
}
app.use(cors(corsOptions));
app.use('/uploads', express.static(path.join(backendDirectory, 'uploads')));

const PORT = process.env.PORT || 3000;

// api's
app.use("/api/v1/user", userRoute);
app.use("/api/v1/company", companyRoute);
app.use("/api/v1/job", jobRoute);
app.use("/api/v1/application", applicationRoute);

const frontendDirectory = path.resolve(backendDirectory, '../frontend/dist');
app.use(express.static(frontendDirectory));

// Serve the React app for client-side routes in production.
app.use((req, res, next) => {
    if (req.method === 'GET' && req.accepts('html') && !req.path.startsWith('/api/')) {
        return res.sendFile(path.join(frontendDirectory, 'index.html'));
    }
    return next();
});


app.listen(PORT, () => {
    connectDB();
    console.log(`Server running at port ${PORT}`);
})
