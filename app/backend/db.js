const mongoose = require('mongoose');
const path = require('path');
async function connectDB() {
  const uri = require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
  if (!uri) {
    throw new Error('MONGO_URI is not set. Add it to your .env file.');
  }

  await mongoose.connect(uri);
  console.log('Connected to MongoDB');
}

mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err.message);
});

mongoose.connection.on('disconnected', () => {
  console.warn('MongoDB disconnected');
});

module.exports = connectDB;
