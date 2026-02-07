const express = require('express');
const authGoogleRoutes = require('./google.routes');
const logoutController = require('../../controllers/logout.controller');
const sessionController = require('../../controllers/session.controller');

const router = express.Router();

router.use('/google', authGoogleRoutes);
router.post('/logout', logoutController);
router.get('/me', sessionController.getCurrentUser);

module.exports = router;