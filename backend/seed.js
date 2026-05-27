const dataStore = require('./dataStore');
require('dotenv').config();

const MONGO = process.env.MONGODB_URI || process.env.MONGO_URI || '';

const sample = [
  {
    title: 'Personal Portfolio',
    description: 'Full-stack portfolio built with Node, Express, MongoDB and a vanilla frontend.',
    link: '',
    tech: ['Node.js', 'Express', 'MongoDB', 'HTML', 'CSS', 'JS']
  },
  {
    title: 'Todo App',
    description: 'A simple todo app demonstrating CRUD operations.',
    link: '',
    tech: ['React', 'Node.js']
  }
];

dataStore.init(MONGO)
  .then(async () => {
    try {
      await dataStore.clearAndSeed(sample);
      console.log('Seed complete');
      process.exit(0);
    } catch (err) {
      console.error('Seed error', err.message || err);
      process.exit(1);
    }
  })
  .catch(err => {
    console.error('Seed init error', err && err.message ? err.message : err);
    process.exit(1);
  });
