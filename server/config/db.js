const mongoose = require('mongoose');
const dbStore = require('../services/dbStore');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/exim_platform';
  try {
    mongoose.set('strictQuery', false);
    // Attempt with a 3 second timeout so the server boots up immediately even without Mongo
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500
    });
    console.log(`[Database] Successfully connected to MongoDB at ${uri}`);
    dbStore.setMongoStatus(true);
  } catch (err) {
    console.log(`[Database] MongoDB not running locally (${err.message}).`);
    console.log(`[Database] Using built-in persistent DBStore engine (server/data/store.json). Full functionality active!`);
    dbStore.setMongoStatus(false);
  }
};

module.exports = connectDB;
