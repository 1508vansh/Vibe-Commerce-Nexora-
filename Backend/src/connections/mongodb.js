// getting-started.js
const mongoose = require('mongoose');

async function main() {
  // place the mongo db url (connection string) here or in an environment variable
  await mongoose.connect(process.env.MONGO_DB_URL);
    console.log('Connected to MongoDB');
}

module.exports = main;