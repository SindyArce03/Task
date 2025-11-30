const router = require('express').Router();
const listController = require('../controllers/listController');
const auth = require('../middleware/authMiddleware');

router.use(auth);

router.get('/', listController.getLists);
router.post('/', listController.createList);
router.delete('/:id', listController.deleteList);

module.exports = router;
