require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const morgan = require('morgan');
const bcrypt = require('bcryptjs');
const User = require('./src/models/User');
const Service = require('./src/models/Service');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/auth', require('./src/routes/auth'));
app.use('/api/services', require('./src/routes/services'));
app.use('/api/appointments', require('./src/routes/appointments'));
app.use('/api/admin', require('./src/routes/admin'));

app.get('/api/health', (_req, res) => res.json({ status: 'ok', message: 'Appointment Booking System API is running.' }));
app.get('*', (_req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

async function seedData() {
  const services = [
    { name: 'General Consultation', description: 'A routine consultation and discussion with a qualified professional.', duration: 30, price: 1500, category: 'Consultation' },
    { name: 'Dental Check-up', description: 'A basic dental examination and oral health consultation.', duration: 30, price: 2000, category: 'Dental' },
    { name: 'Eye Examination', description: 'A standard vision and eye health check-up.', duration: 30, price: 1800, category: 'Eye Care' },
    { name: 'Follow-up Visit', description: 'A follow-up appointment to review progress and next steps.', duration: 20, price: 1000, category: 'Consultation' }
  ];
  for (const item of services) await Service.updateOne({ name: item.name }, { $setOnInsert: item }, { upsert: true });
  if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    const existing = await User.findOne({ email: process.env.ADMIN_EMAIL.toLowerCase() });
    if (!existing) {
      const password = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
      await User.create({ name: process.env.ADMIN_NAME || 'Administrator', email: process.env.ADMIN_EMAIL.toLowerCase(), password, role: 'admin' });
      console.log('Admin account created from environment settings.');
    }
  }
}

const PORT = process.env.PORT || 3000;
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/appointment_booking_system')
  .then(async () => {
    console.log('Connected to MongoDB.');
    await seedData();
    app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('Could not connect to MongoDB:', err.message);
    console.error('Start MongoDB and check MONGODB_URI in your .env file.');
    process.exit(1);
  });
