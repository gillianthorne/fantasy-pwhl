const {
    getTeamById,
    getTeamRoster
} = require('../models/teamModel');

const getTeamById = async (req, res) => {
    const { team_id } = req.params;
    const user_id = req.user ? req.user.id : undefined; // get user_id from request if user is logged in

    try {
        const team = await getTeamById(user_id, team_id);
        res.status(200).json({ message: 'Team retrieved successfully', team });
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
}

const getTeamRoster = async (req, res) => {
    const { team_id } = req.params;
    const user_id = req.user ? req.user.id : undefined;

    try {
        const rosters = await getTeamRoster(user_id, team_id);
        res.status(200).json({ message: 'Rosters retrieved successfully', rosters});
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
}

module.exports = {
    getTeamById,
    getTeamRoster
};