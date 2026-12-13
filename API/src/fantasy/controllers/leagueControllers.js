const League = require('../models/leagueModel.js');

const createLeague = async (req, res) => {
    const { name, season_id, max_teams, max_roster_size, is_public } = req.body;
    const commissioner_id = req.user.id; // user creating the league is the commissioner

    try {
        const league = await League.createLeague(name, season_id, max_teams, max_roster_size, is_public, commissioner_id);
        res.status(201).json({ message: 'League created successfully', league });
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
};

const getAllLeagues = async (req, res) => {
    const { season_id } = req.query; // get season_id from query parameters

    const user_id = req.user ? req.user.id : null; // get user_id from request if user is logged in, otherwise set to null
    try {
        const leagues = await League.getAllLeagues(user_id, season_id);
        console.log(leagues);
        res.status(200).json({ message: 'Leagues retrieved successfully', leagues });
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
};

const getLeagueById = async (req, res) => {
    // league_id is passed as /:league_id in the route, so we can get it from req.params
    const { league_id } = req.params;

    try {
        const league = await League.getLeagueById(league_id);
        res.status(200).json({ message: 'League retrieved successfully', league });
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
};

const updateLeague = async (req, res) => {
    const { league_id } = req.params;

    const user_id = req.user.id; // get user_id from request if user is logged in

    // all fields are optional, so we can just destructure them from req.body
    const { name, season_id, max_teams, max_roster_size, is_public } = req.body;

    try {
        const updatedLeague = await League.updateLeague(user_id, league_id, name, season_id, max_teams, max_roster_size, is_public);
        res.status(200).json({ message: 'League updated successfully', updatedLeague });
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
};

const deleteLeague = async (req, res) => {
    const { league_id } = req.params;

    const user_id = req.user.id; // get user_id from request if user is logged in

    try {
        const deletedLeague = await League.deleteLeague(user_id, league_id);
        res.status(200).json({ message: 'League deleted successfully', deletedLeague });
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
};

const joinLeague = async (req, res) => {
    const { league_id } = req.params;
    const { team_name } = req.body; // get team_name from request body
    const user_id = req.user.id; // get user_id from request if user is logged in

    try {
        const team = await League.joinLeague(user_id, league_id, team_name);
        res.status(200).json({ message: 'Joined league successfully', team });
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
};

const getTeamsInLeague = async (req, res) => {
    const { league_id } = req.params;
    const user_id = req.user ? req.user.id : null; // get user_id from request if user is logged in, otherwise set to null

    try {
        const teams = await League.getTeamsInLeague(user_id, league_id);
        console.log(teams);
        res.status(200).json({ message: 'Teams retrieved successfully', teams });
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
};

module.exports = {
    createLeague,
    getAllLeagues,
    getLeagueById,
    updateLeague,
    deleteLeague,
    getTeamsInLeague,
    joinLeague
};