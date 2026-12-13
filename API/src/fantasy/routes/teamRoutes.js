const express = require('express');
const { requireAuth, requireOptionalAuth } = require('../../middleware/requireAuth.js');

const { 
    getTeam,
    getRoster,
    addPlayer
} = require('../controllers/teamControllers.js');

const router = express.Router();

router.get('/:team_id', requireOptionalAuth, getTeam);

router.get('/:team_id/roster', requireOptionalAuth, getRoster);

router.post('/:team_id/roster', requireAuth, addPlayer);

module.exports = router;