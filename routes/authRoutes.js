const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

// WORKSHEET DEMO ONLY: this route does not verify real user credentials.
// Disable/remove it or replace it with a real login before public deployment.
router.post('/demo-token', (req, res) => {
  if (process.env.NODE_ENV === 'production' && process.env.ENABLE_DEMO_TOKEN !== 'true') {
    return res.status(403).json({ message: 'Demo token endpoint is disabled in production.' });
  }
  const demoUser = { id: 1, name: 'Demo Student Administrator', role: 'admin' };
  const token = jwt.sign(demoUser, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1h'
  });
  res.json({ message: 'Demo token generated successfully.', token });
});

module.exports = router;
