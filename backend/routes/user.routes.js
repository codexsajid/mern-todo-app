const express = require('express');
const { signUpUser, signInUser } = require('../controller/user.controller');
const { userMiddleware } = require('../middlewares/user.middlewares');
const router = express.Router();

router.post('/auth/signup',signUpUser)
router.post('/auth/login',userMiddleware,signInUser)

module.exports = router;