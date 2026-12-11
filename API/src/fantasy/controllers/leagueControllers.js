const createLeauge = async (req, res) => {
    const { name, season_id, max_teams, max_roster_size, is_public } = req.body;
    const commissioner_id = req.user.id; // user creating the league is the commissioner

    try {
        const league = await League.createLeague(name, season_id, max_teams, max_roster_size, is_public, commissioner_id);
        res.status(201).json({ message: 'League created successfully', league });
    } catch (error) {
        res.status(error.statusCode || 500).json({ message: error.message });
    }
};