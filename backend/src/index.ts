import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import pool from './db';
import userRoutes from './routes/user';
import applicationRoutes from './routes/application.routes';
import eventRoutes from './routes/event.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4001;

// Middleware
app.use(cors({ 
  origin: (origin, callback) => {
    // Allow all origins in development
    callback(null, true);
  }, 
  credentials: true 
}));
app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/events', eventRoutes);

app.get('/health', async (req: Request, res: Response) => {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT NOW()');
    client.release();
    res.json({ status: 'OK', message: 'UNİG API is running', database: result.rows[0] });
  } catch (error) {
    res.status(500).json({ status: 'ERROR', message: 'Database connection error', error });
  }
});

// Root path
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to UNİG API' });
});

// Error handling middleware
app.use((err: any, req: Request, res: Response, next: any) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

// App initialization
app.listen(PORT, async () => {
  console.log(`🚀 UNİG Server is running on http://localhost:${PORT}`);
  
  // Basic connection check at startup
  try {
    const client = await pool.connect();
    console.log('✅ Connected to PostgreSQL successfully');
    client.release();
  } catch (err) {
    console.error('❌ Failed to connect to database at startup:', err);
  }
});
