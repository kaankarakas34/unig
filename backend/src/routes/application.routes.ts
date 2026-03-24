import { Router } from 'express';
import pool from '../db';
import { validateRequest } from '../middleware/validateRequest';
import { submitApplicationSchema } from '../validators/application.validator';

const router = Router();

// Submit an application
router.post('/apply', validateRequest(submitApplicationSchema), async (req, res) => {
  try {
    const {
      fullName, email, phone, city, district, 
      school, department, hobbies, curiosityTopic, 
      contribution, sharingPreference, mentorshipExperience, 
      contentFollowed, futureVision, communityExpectation
    } = req.body;

    const query = `
      INSERT INTO applications (
        full_name, email, phone, city, district, 
        school, department, hobbies, curiosity_topic, 
        contribution, sharing_preference, mentorship_experience, 
        content_followed, future_vision, community_expectation, 
        status
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, 'PENDING')
      RETURNING id;
    `;

    const values = [
      fullName, email, phone, city, district, 
      school, department, hobbies, curiosityTopic, 
      contribution, sharingPreference, mentorshipExperience, 
      contentFollowed, futureVision, communityExpectation
    ];

    const result = await pool.query(query, values);
    
    res.status(201).json({ 
      message: 'Application submitted successfully', 
      applicationId: result.rows[0].id 
    });
  } catch (error: any) {
    console.error('Application submission error:', error);
    if (error.code === '23505') {
       return res.status(400).json({ message: 'Bu e-posta adresi ile zaten bir başvurunuz bulunmaktadır.' });
    }
    res.status(500).json({ message: 'Başvuru sırasında bir hata oluştu.' });
  }
});

// List applications (Admin)
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM applications ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Approve application
router.post('/:id/approve', async (req, res) => {
  const { id } = req.params;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    
    // 1. Get application
    const appRes = await client.query('SELECT * FROM applications WHERE id = $1', [id]);
    if (appRes.rows.length === 0) {
      return res.status(404).json({ message: 'Application not found' });
    }
    const application = appRes.rows[0];

    // 2. Create user (Initial password is phone number for simplicity)
    const userRes = await client.query(
      'INSERT INTO users (email, password, name, role) VALUES ($1, $2, $3, $4) ON CONFLICT (email) DO UPDATE SET role = EXCLUDED.role RETURNING id',
      [application.email, application.phone, application.full_name, 'MEMBER']
    );

    // 3. Update application status
    await client.query('UPDATE applications SET status = $1 WHERE id = $2', ['APPROVED', id]);

    await client.query('COMMIT');
    res.json({ message: 'Application approved and user created', userId: userRes.rows[0].id });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Approval error:', error);
    res.status(500).json({ message: 'Internal server error' });
  } finally {
    client.release();
  }
});

// Reject application
router.post('/:id/reject', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('UPDATE applications SET status = $1 WHERE id = $2', ['REJECTED', id]);
    res.json({ message: 'Application rejected' });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
