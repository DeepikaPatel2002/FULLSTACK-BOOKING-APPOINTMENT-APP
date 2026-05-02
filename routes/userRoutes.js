
const express = require('express');
const router = express.Router();

const userController = require('../controller/userController');

router.post('/users',userController.addUser);
router.get('/users',userController.getUser);
router.delete('/users/:id',userController.deleteUser);

module.exports = router;