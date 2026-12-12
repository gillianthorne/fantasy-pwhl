const express = require('express');
const { requireAuth, requireOptionalAuth } = require('../../middleware/requireAuth.js');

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

router.get('/', requireOptionalAuth, getAllLeagues);

router.get('/:league_id', requireOptionalAuth, getLeagueById);

router.put('/:league_id', requireAuth, updateLeague);

router.delete('/:league_id', requireAuth, deleteLeague);

router.post('/:league_id/join', requireAuth, joinLeague);

router.get('/:league_id/teams', requireOptionalAuth, getTeamsInLeague);

module.exports = router;