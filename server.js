const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

// In-memory fallback dataset in case local MongoDB is offline
let inMemoryVolunteers = [
  {
    _id: 'vol-mem-1',
    name: 'Dr. Elena Rostova',
    skill: 'Carbon Accounting & GHG Protocol Auditing',
    secondarySkills: ['LCA Life Cycle Analysis', 'ESG Reporting', 'Python'],
    location: 'Berlin, Germany',
    remote: true,
    hoursContributed: 240,
    co2AvoidedTons: 142.5,
    rating: 4.9,
    availability: '5-10 hrs / week',
    badge: 'Verified Climate Lead',
    bio: '10+ years helping corporate supply chains quantify Scope 3 emissions under SBTi.'
  },
  {
    _id: 'vol-mem-2',
    name: 'Marcus K. Vance',
    skill: 'Solar PV System Design & Installation',
    secondarySkills: ['Microgrid Integration', 'Battery Storage (BESS)'],
    location: 'Denver, Colorado, USA',
    remote: false,
    hoursContributed: 385,
    co2AvoidedTons: 218.0,
    rating: 5.0,
    availability: 'Weekend Fieldwork',
    badge: 'Master Installer',
    bio: 'NABCEP certified solar engineer installing off-grid community microgrids.'
  },
  {
    _id: 'vol-mem-3',
    name: 'Amina Al-Mansoor',
    skill: 'Permaculture & Regenerative Agroforestry',
    secondarySkills: ['Soil Microbiology', 'Drip Irrigation'],
    location: 'Nairobi, Kenya',
    remote: true,
    hoursContributed: 195,
    co2AvoidedTons: 86.4,
    rating: 4.8,
    availability: '10-15 hrs / week',
    badge: 'Regenerative Farmer',
    bio: 'Transforming degraded drylands into high-yield multi-strata food forests.'
  }
];

let mongoConnected = false;

// Define Mongoose Schema
const VolunteerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  skill: { type: String, required: true },
  secondarySkills: [String],
  location: String,
  remote: Boolean,
  hoursContributed: { type: Number, default: 0 },
  co2AvoidedTons: { type: Number, default: 0 },
  rating: { type: Number, default: 5.0 },
  availability: String,
  badge: String,
  bio: String
}, { timestamps: true });

const Volunteer = mongoose.model('Volunteer', VolunteerSchema);

// Resilient MongoDB Connection (does not crash server if offline)
mongoose.connect('mongodb://127.0.0.1:27017/green_skills', {
  serverSelectionTimeoutMS: 3000
}).then(() => {
  mongoConnected = true;
  console.log('Connected to MongoDB successfully.');
}).catch((err) => {
  mongoConnected = false;
  console.warn('MongoDB not detected locally. Operating in resilient In-Memory Mode.');
});

// GET Route: Fetch all volunteers
app.get('/api/volunteers', async (req, res) => {
  try {
    if (mongoConnected && mongoose.connection.readyState === 1) {
      const volunteers = await Volunteer.find();
      if (volunteers && volunteers.length > 0) {
        return res.json(volunteers);
      }
    }
  } catch (err) {
    console.warn('Database read error, serving in-memory volunteers.');
  }
  res.json(inMemoryVolunteers);
});

// POST Route: Save a new volunteer
app.post('/api/volunteers', async (req, res) => {
  try {
    if (mongoConnected && mongoose.connection.readyState === 1) {
      const newVolunteer = new Volunteer(req.body);
      await newVolunteer.save();
      return res.status(201).json(newVolunteer);
    }
  } catch (err) {
    console.warn('Database write error, appending to in-memory store.');
  }

  const memRecord = {
    _id: `vol-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString()
  };
  inMemoryVolunteers.push(memRecord);
  res.status(201).json(memRecord);
});

// System Health & Diagnostics Route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    version: '2.0.0',
    database: mongoConnected ? 'MongoDB (Connected)' : 'In-Memory (Resilient Fallback)',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Serve production frontend assets when built
const distPath = path.join(__dirname, 'frontend', 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Green Skills Registry Backend running on http://localhost:${PORT}`);
});
