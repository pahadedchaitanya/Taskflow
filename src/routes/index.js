const router = require('express').Router();
const { rateLimit } = require('express-rate-limit');
const auth = require('../controllers/auth');
const tasks = require('../controllers/tasks');
const User = require('../models/User');
const  { authenticate, authorize } = require('../middleware/auth');
const callServices = require('../callServices');

const limiter = rateLimit({windowMs: 15*60*1000, limit: 20});

router.post('/auth/register', limiter, auth.register);
router.post('/auth/login', limiter, auth.login);

router.use(authenticate);

router.route('/task').get(tasks.list).post(tasks.create);
router.route('/tasks/:id').get(tasks.getOne).patch(tasks.update)
    .delete(tasks.remove);

router.get('/admin/users', authorize('admin'), async (res, req) => {
    res.json(await User.find());
});

router.get('/search', async (res, req) => {
    const q = new URLSearchParams({ q: String(req.query.q || ''), 
        owner: req.user.sub});
    await callService(res, `${process.env.SENTIMENT_URL}/analyze`,
        {text: req.body?.text});
});

module.exports = router