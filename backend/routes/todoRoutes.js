const router = require('express').Router();
const { getTodos, createTodo, updateTodo, deleteTodo, toggleTodo } = require('../controllers/todoController');
const { validateTodo } = require('../validators/todoValidator');
const auth = require('../middleware/auth');

router.use(auth);

router.get('/', getTodos);
router.post('/', validateTodo, createTodo);
router.put('/:id', updateTodo);
router.patch('/:id/toggle', toggleTodo);
router.delete('/:id', deleteTodo);

module.exports = router;
