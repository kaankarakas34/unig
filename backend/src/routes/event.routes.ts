import { Router } from 'express';
import pool from '../db';
import { authenticate } from '../middleware/auth';

const router = Router();

// List events
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM events ORDER BY start_time DESC');
    res.json(result.rows);
  } catch (error: any) {
    console.error('Error fetching events:', error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
});

// Create event
router.post('/', authenticate, async (req, res) => {
  try {
    const { title, description, startTime, endTime, location, capacity, imageUrl } = req.body;
    const organizerId = (req as any).user.id;

    const query = `
      INSERT INTO events (title, description, start_time, end_time, location, capacity, organizer_id, image_url)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *;
    `;

    const values = [title, description, startTime, endTime, location, capacity, organizerId, imageUrl];
    const result = await pool.query(query, values);

    res.status(201).json(result.rows[0]);
  } catch (error: any) {
    console.error('Error creating event:', error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
});

export default router;
