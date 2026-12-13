const {
    getTeamById,
    getTeamRoster,
    addRosterPlayer
} = require('../models/teamModel');

const getTeam = async (req, res) => {
    const { team_id } = req.params;

    // with requireOptionalAuth middleware, req.user will be undefined if the user is not logged in
    // if the user is not logged in, we can just set user_id to null
    const user_id = req.user ? req.user.id : null;

    try {
        const team = await getTeamById(user_id, team_id);
        res.status(200).json({ message: 'Team retrieved successfully', team });
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
}

const getRoster = async (req, res) => {
    const { team_id } = req.params;
    const user_id = req.user.id;

    try {
        const roster = await getTeamRoster(user_id, team_id);
        res.status(200).json({ message: 'Rosters retrieved successfully', roster });
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
}

const addPlayer = async (req, res) => {
    const { team_id } = req.params;
    const { player_id } = req.body;
    const user_id = req.user.id;

    try {
        const player = await addRosterPlayer(user_id, team_id, player_id);
        res.status(200).json({ message: 'Player successfully added to roster', player });
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
}

module.exports = {
    getTeam,
    getRoster,
    addPlayer
};