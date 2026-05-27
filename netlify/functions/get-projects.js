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
    await connectMongo();
    if (mongooseConnected && Project) {
      const projects = await Project.find().sort({ createdAt: -1 }).limit(50).lean();
      return { statusCode: 200, body: JSON.stringify(projects) };
    }

    // file fallback
    if (!fs.existsSync(dataFile)) {
      fs.mkdirSync(path.dirname(dataFile), { recursive: true });
      fs.writeFileSync(dataFile, JSON.stringify([]));
    }
    const data = JSON.parse(fs.readFileSync(dataFile, 'utf8') || '[]');
    const sorted = data.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 50);
    return { statusCode: 200, body: JSON.stringify(sorted) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: 'Failed to fetch projects', detail: err.message }) };
  }
};
