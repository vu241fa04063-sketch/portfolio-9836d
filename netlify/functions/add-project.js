const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

let mongooseConnected = false;
let Project;

const dataFile = path.join(process.cwd(), 'data', 'projects.json');

const connectMongo = async () => {
  if (mongooseConnected) return;
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
  if (!uri) return;
  await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
  const projectSchema = new mongoose.Schema({
    title: String,
    description: String,
    link: String,
    tech: [String],
    image: String,
    createdAt: { type: Date, default: Date.now }
  });
  Project = mongoose.models.Project || mongoose.model('Project', projectSchema);
  mongooseConnected = true;
};

exports.handler = async function(event) {
  try {
    if (event.httpMethod !== 'POST') return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };

    const body = event.body ? JSON.parse(event.body) : {};
    const { title, description, link, tech, image } = body;
    const p = { title, description, link, tech: Array.isArray(tech) ? tech : (tech ? String(tech).split(',').map(t => t.trim()) : []), image };

    await connectMongo();
    if (mongooseConnected && Project) {
      const proj = new Project(p);
      const saved = await proj.save();
      return { statusCode: 201, body: JSON.stringify(saved) };
    }

    // file fallback
    if (!fs.existsSync(dataFile)) {
      fs.mkdirSync(path.dirname(dataFile), { recursive: true });
      fs.writeFileSync(dataFile, JSON.stringify([]));
    }
    const data = JSON.parse(fs.readFileSync(dataFile, 'utf8') || '[]');
    const item = Object.assign({}, p, { createdAt: new Date().toISOString(), id: Date.now() });
    data.push(item);
    try { fs.writeFileSync(dataFile, JSON.stringify(data, null, 2)); } catch (e) {
      // writing in Netlify functions may be ephemeral; ignore write failures
    }
    return { statusCode: 201, body: JSON.stringify(item) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: 'Failed to create project', detail: err.message }) };
  }
};
