const express = require('express');
const router = express.Router();
const dataStore = require('../dataStore');

// GET /api/projects
router.get('/', async (req, res) => {
  try {
    const projects = await dataStore.getProjects();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// POST /api/projects
router.post('/', async (req, res) => {
  try {
    const { title, description, link, tech, image } = req.body;
    const p = { title, description, link, tech, image };
    const saved = await dataStore.addProject(p);
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: 'Failed to create project' });
  }
});

module.exports = router;
