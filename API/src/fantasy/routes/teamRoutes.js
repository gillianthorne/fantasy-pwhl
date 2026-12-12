const express = require('express');
const requireAuth = require('../../middleware/requireAuth.js');

const { 
    getTeamById,
    getTeamRoster,
    addRosterPlayer
} = require('../controllers/teamControllers.js');

const router = express.Router();

router.get('/:team_id', getTeamById);

router.get('/:team_id/roster', getTeamRoster)

router.post('/:team_id/roster', requireAuth, addRosterPlayer)

module.exports = router;