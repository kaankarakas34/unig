import pool from './index';
import bcrypt from 'bcryptjs';

const seed = async () => {
  const client = await pool.connect();
  try {
    console.log('🌱 Seeding database...');
    
    // Clear data
    await client.query('TRUNCATE users, applications, events, trainings CASCADE');
    
    // 1. Create Admins
    const hashedPass = await bcrypt.hash('admin123', 10);
    const adminRes = await client.query(
      "INSERT INTO users (email, password, name, role) VALUES ($1, $2, $3, $4) RETURNING id",
      ['admin@unig.com', hashedPass, 'UNİG Yönetici', 'ADMIN']
    );
    const adminId = adminRes.rows[0].id;
    console.log('✅ Admin user created');

    // 2. Create sample events
    const eventTimeStart = new Date();
    eventTimeStart.setDate(eventTimeStart.getDate() + 7);
    const eventTimeEnd = new Date(eventTimeStart);
    eventTimeEnd.setHours(eventTimeEnd.getHours() + 2);

    await client.query(`
      INSERT INTO events (title, description, start_time, end_time, location, capacity, organizer_id)
      VALUES 
      ($1, $2, $3, $4, $5, $6, $7),
      ($8, $9, $10, $11, $12, $13, $14)
    `, [
      'Tanışma Toplantısı', 'UNİG platformuna hoş geldiniz! İlk toplantımızda bir araya geliyoruz.', 
      eventTimeStart, eventTimeEnd, 'Zoom (Online)', 100, adminId,
      'Teknoloji ve Girişimcilik Zirvesi', 'Geleceğin teknolojilerini tartışıyoruz.', 
      new Date(eventTimeStart.getTime() + 86400000 * 2), new Date(eventTimeEnd.getTime() + 86400000 * 2), 
      'İstanbul Kongre Merkezi', 500, adminId
    ]);
    console.log('✅ Sample events created');

    // 3. Create sample trainings
    await client.query(`
      INSERT INTO trainings (title, description, content, category, instructor_id)
      VALUES 
      ($1, $2, $3, $4, $5),
      ($6, $7, $8, $9, $10)
    `, [
      'Girişimcilik 101', 'Temel girişimcilik kavramları.', 'Ders içerikleri burada yer alacak...', 'Girişimcilik', adminId,
      'Full-Stack Web Geliştirme', 'React ve Node.js ile modern web geliştirme.', 'Kapsamlı eğitim serisi...', 'Teknoloji', adminId
    ]);
    console.log('✅ Sample trainings created');

    console.log('🏁 Database seeding complete!');
  } catch (error) {
    console.error('❌ Seeding failed:', error);
  } finally {
    client.release();
    process.exit();
  }
};

seed();
