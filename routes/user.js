const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync');
const passport = require('passport');
const { renderSignupForm, signup, renderLoginForm, login, logout } = require('../controller/users');


router.route('/signup').get(wrapAsync(renderSignupForm))
                     .post(wrapAsync(signup));

router.route('/login').get(wrapAsync(renderLoginForm))
                     .post(passport.authenticate('local', {
                         failureFlash: true,
                         failureRedirect: '/login'   
                     }), wrapAsync(login));


router.route('/logout').get(logout);

module.exports = router;