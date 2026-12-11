const express = require('express');

const {
    createLeague,
    getAllLeagues,
    getLeagueById
} = require('../controllers/leagueControllers.js');

const router = express.Router();

router.post('/', createLeague);

router.get('/', getAllLeagues);

router.get('/:league_id', getLeagueById);

module.exports = router;