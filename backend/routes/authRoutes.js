const router = require('express').Router();
const { register, login, logout, refresh, getMe } = require('../controllers/authController');
const { validateRegister, validateLogin } = require('../validators/authValidator');
const auth = require('../middleware/auth');

router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);
router.post('/logout', logout);
router.post('/refresh', refresh);
router.get('/me', auth, getMe);

module.exports = router;
