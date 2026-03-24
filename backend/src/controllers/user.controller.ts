import { Request, Response } from 'express';
import pool from '../db';
import { hashPassword, comparePassword, generateToken } from '../utils/auth';
import { z } from 'zod';

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(2),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export const register = async (req: Request, res: Response) => {
  try {
    const validatedData = registerSchema.parse(req.body);
    const { email, password, name } = validatedData;

    // Check if user exists
    const checkUser = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (checkUser.rows.length > 0) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    const hashedPassword = await hashPassword(password);
    const result = await pool.query(
      'INSERT INTO users (email, password, name) VALUES ($1, $2, $3) RETURNING id, email, name, role',
      [email, hashedPassword, name]
    );

    const user = result.rows[0];
    const token = generateToken({ id: user.id, role: user.role });

    res.status(201).json({ user, token });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ errors: error.errors });
    }
    res.status(500).json({ message: 'Error registering user', error: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const validatedData = loginSchema.parse(req.body);
    const { email, password } = validatedData;

    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    const user = result.rows[0];

    if (!user || !(await comparePassword(password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    delete user.password;
    const token = generateToken({ id: user.id, role: user.role });

    res.json({ user, token });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ errors: error.errors });
    }
    res.status(500).json({ message: 'Error logging in', error: error.message });
  }
};

export const getMe = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const result = await pool.query('SELECT id, email, name, role, avatar_url, created_at FROM users WHERE id = $1', [userId]);
    const user = result.rows[0];

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching user profile', error: error.message });
  }
};

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT id, email, name, role, avatar_url, created_at FROM users ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
};

export const getAdminStats = async (req: Request, res: Response) => {
  try {
    const userCount = await pool.query('SELECT COUNT(*) FROM users');
    const appCount = await pool.query("SELECT COUNT(*) FROM applications WHERE status = 'PENDING'");
    
    // For now, these are 0 or random because tables might be empty or missing
    // In a real project, we'd query events or trainings as well
    const eventCount = await pool.query('SELECT COUNT(*) FROM events');
    
    res.json({
      totalMembers: parseInt(userCount.rows[0].count),
      pendingApplications: parseInt(appCount.rows[0].count),
      announcedEvents: parseInt(eventCount.rows[0].count),
      totalKP: '12K' // For now, hardcoded because KP system isn't in DB yet
    });
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching admin stats', error: error.message });
  }
};
