const express = require('express');
const requireAuth = require('../../middleware/requireAuth.js');

const {
    createLeague,
    getAllLeagues,
    getLeagueById,
    updateLeague,
    deleteLeague,
    joinLeague,
    getTeamsInLeague
} = require('../controllers/leagueControllers.js');

const router = express.Router();

router.post('/', requireAuth, createLeague);

router.get('/', getAllLeagues);

router.get('/:league_id', getLeagueById);

router.put('/:league_id', requireAuth, updateLeague);

router.delete('/:league_id', requireAuth, deleteLeague);

router.post('/:league_id/join', requireAuth, joinLeague);

router.get('/:league_id/teams', getTeamsInLeague);

module.exports = router;