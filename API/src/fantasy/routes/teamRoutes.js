const express = require('express');
const requireAuth = require('../../middleware/requireAuth.js');

const { 
    getTeam,
    getRoster,
    addPlayer
} = require('../controllers/teamControllers.js');

const router = express.Router();

router.get('/:team_id', getTeam);

router.get('/:team_id/roster', getRoster);

router.post('/:team_id/roster', requireAuth, addPlayer);

module.exports = router;