const express = require('express');

const { 
    getTeamById,
    getTeamRoster
} = require('../controllers/teamControllers.js');

const router = express.Router();

router.get('/:team_id', getTeamById);

router.get('/:team_id/roster', getTeamRoster)

module.exports = router;