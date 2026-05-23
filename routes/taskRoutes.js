const express = require('express');
const { getTasks, createTask, updateTask, deleteTask } = require('../controllers/taskController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

router.use(authMiddleware);
router.get('/', getTasks);
router.post('/', roleMiddleware('admin'), createTask);
router.put('/:id', updateTask);
router.delete('/:id', roleMiddleware('admin'), deleteTask);

module.exports = router;
