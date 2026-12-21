require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
const logger = require('./middleware/logger');
const authMiddleware = require('./middleware/authMiddleware');
const checkRole = require('./middleware/role');
const errorHandler = require('./middleware/errorHandler');
const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = process.env.PORT || 3443;

app.set('view engine', 'ejs');
app.set('views', './views');
app.use(helmet());
app.use(compression({ threshold: 0 }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'Too many requests. Please try again later.' }
});

app.get('/', (req, res) => res.render('index', {
  student: { name: 'Juan Dela Cruz', course: 'BSIT', year: 1 }
}));
app.get('/health', (req, res) => res.status(200).json({ status: 'ok', message: 'Student Management System is running.' }));
app.use('/auth', authRoutes);

// Student endpoints require a valid JWT and are rate-limited.
app.use('/students', apiLimiter, authMiddleware, studentRoutes);

// Original LMS book endpoints retained; protected by JWT and admin role.
app.use('/books', authMiddleware, checkRole, bookRoutes);
app.get('/authors', (req, res) => res.json(['John Smith', 'Maria Santos', 'Pedro Cruz']));
app.get('/about', (req, res) => res.json({ library: 'Library Management System', information: 'A system for managing library books and records.' }));
app.get('/contact', (req, res) => res.json({ email: 'library@example.com', phone: '09123456789' }));
app.get('/test-error', (req, res, next) => next(new Error('Test Error')));

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use(errorHandler);

async function startServer() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET is missing or too short. Set a random secret of at least 32 characters in .env.');
  }
  await connectDB();
  app.listen(PORT, () => {
    console.log('Student Management System is running!');
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

if (require.main === module) {
  startServer().catch(error => {
    console.error('Application startup failed:', error.message);
    process.exit(1);
  });
}

module.exports = app;
