const express = require('express');
const { register, login } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

if (process.env.NODE_ENV === 'production') {
  router.post('/register', authMiddleware, roleMiddleware('admin'), register);
} else {
  router.post('/register', register);
}
router.post('/login', login);

module.exports = router;
