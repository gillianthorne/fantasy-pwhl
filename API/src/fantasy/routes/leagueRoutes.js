const express = require('express');

const {
    createLeague,
    getAllLeagues,
    getLeagueById,
    updateLeague
} = require('../controllers/leagueControllers.js');

const router = express.Router();

router.post('/', createLeague);

router.get('/', getAllLeagues);

router.get('/:league_id', getLeagueById);

router.put('/:league_id', updateLeague);

module.exports = router;