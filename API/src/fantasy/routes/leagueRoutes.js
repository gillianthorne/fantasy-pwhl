const express = require('express');

const {
    createLeague,
    getAllLeagues,
    getLeagueById,
    updateLeague,
    deleteLeague
} = require('../controllers/leagueControllers.js');

const router = express.Router();

router.post('/', createLeague);

router.get('/', getAllLeagues);

router.get('/:league_id', getLeagueById);

router.put('/:league_id', updateLeague);

router.delete('/:league_id', deleteLeague);

module.exports = router;