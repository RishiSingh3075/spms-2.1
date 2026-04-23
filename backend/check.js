require('dotenv').config();
const mongoose = require('mongoose');
const { connectDB } = require('./config/database');
const Group = require('./models/Group');
const Faculty = require('./models/Faculty');

async function check() {
  await connectDB();
  const groups = await Group.find({ name: { $regex: 'Test Group' } }).populate('allocatedFaculty');
  console.log(groups.map(g => ({ name: g.name, status: g.status, memberCount: g.members.length, allocatedFaculty: g.allocatedFaculty })));
  process.exit(0);
}
check();
