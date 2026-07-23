const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Request Logger Middleware
app.use((req, res, next) => {
  console.log(`[Backend Request] ${req.method} ${req.url} - IP: ${req.ip}`);
  next();
});

// Import controller routes and middleware
const { signupUser, loginUser } = require('./controllers/authController');
const {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  publishProject,
  deleteProject,
} = require('./controllers/projectController');
const { protect } = require('./middleware/authMiddleware');

// Health Check Route
app.get('/api', (req, res) => {
  res.json({ message: 'Website Builder API is running' });
});

// Authentication Routes
app.post('/api/auth/signup', signupUser);
app.post('/api/auth/login', loginUser);

// Project Routes (protected by JWT middleware)
app.post('/api/projects', protect, createProject);
app.get('/api/projects', protect, getProjects);
app.get('/api/projects/:id', protect, getProjectById);
app.put('/api/projects/:id', protect, updateProject);

// Publish Project
app.put('/api/projects/:id/publish', protect, publishProject);

app.delete('/api/projects/:id', protect, deleteProject);

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('[Server Error]', err.stack);
  res.status(500).json({ message: 'Something went wrong on the server' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in production/dev on port ${PORT}`);
});
