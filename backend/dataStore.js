const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Project = require('./models/Project');

const dataDir = path.join(__dirname, '..', 'data');
const filePath = path.join(dataDir, 'projects.json');

let mode = 'file';

function ensureFile() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(filePath)) fs.writeFileSync(filePath, JSON.stringify([]));
  mode = 'file';
  console.log('Using file storage at', filePath);
}

async function init(mongoUri) {
  if (mongoUri && (mongoUri.startsWith('mongodb://') || mongoUri.startsWith('mongodb+srv://'))) {
    try {
      await mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true });
      mode = 'mongo';
      console.log('Connected to MongoDB (dataStore)');
      return;
    } catch (err) {
      console.error('MongoDB connection failed, falling back to file store:', err.message);
      ensureFile();
      return;
    }
  }

  ensureFile();
}

async function getProjects() {
  if (mode === 'mongo') {
    return Project.find().sort({ createdAt: -1 }).limit(50);
  }
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8')) || [];
  return data.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 50);
}

async function addProject(p) {
  if (mode === 'mongo') {
    const proj = new Project(p);
    return proj.save();
  }
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8')) || [];
  const item = Object.assign({}, p, { createdAt: new Date().toISOString(), id: Date.now() });
  data.push(item);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  return item;
}

async function clearAndSeed(sample) {
  if (mode === 'mongo') {
    await Project.deleteMany({});
    await Project.insertMany(sample.map(s => ({ ...s })));
    return;
  }
  const seeded = sample.map((s, i) => ({ ...s, createdAt: new Date().toISOString(), id: Date.now() + i }));
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(seeded, null, 2));
}

module.exports = {
  init,
  getProjects,
  addProject,
  clearAndSeed,
};
