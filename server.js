const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Serves the frontend

// Mock Database for Projects and Tasks
let projects = [
    { id: 1, name: 'CodeAlpha Final Submission', tasks: ['Finish Task 1', 'Finish Task 2', 'Record Video'] }
];

// Get all projects
app.get('/api/projects', (req, res) => {
    res.json(projects);
});

// Create a new project
app.post('/api/projects', (req, res) => {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'Project name required' });
    
    const newProject = { id: Date.now(), name, tasks: [] };
    projects.push(newProject);
    res.json(newProject);
});

// Add a task to a specific project
app.post('/api/projects/:id/tasks', (req, res) => {
    const project = projects.find(p => p.id === parseInt(req.params.id));
    if (project) {
        project.tasks.push(req.body.task);
        res.json(project);
    } else {
        res.status(404).json({ error: 'Project not found' });
    }
});

const PORT = 3002;
app.listen(PORT, () => console.log(`Project Management Server running on http://localhost:${PORT}`));