const express = require('express');

const { 
    getTeamById 
} = require('../controllers/teamControllers.js');

const router = express.Router();

router.get('/:team_id', getTeamById);

module.exports = router;