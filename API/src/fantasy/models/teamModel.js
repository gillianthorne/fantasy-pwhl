class FantasyTeam {
    static async getTeamById(user_id, team_id) {
        // check if the team exists in the database
        const query = 'SELECT * FROM pwhlfantasy.teams WHERE id = ?';
        const result = await pool.query(query, [team_id]);

        if (result.length === 0) {
            // throw an error with status code 404 if the team is not found
            throw new Error('Team not found', { statusCode: 404 });
        }

        // check if the team is part of a league that the user is part of
        const query2 = 'SELECT * FROM pwhlfantasy.leagues WHERE id = ? AND user_id = ?';
        const result2 = await pool.query(query2, [result[0][0].league_id, user_id]);

        // check if the team is on in a league that is public
        const query3 = 'SELECT * FROM pwhlfantasy.leagues WHERE id = ? AND is_public = 1';
        const result3 = await pool.query(query3, [result[0][0].league_id]);

        if (result2.length === 0 && result3.length === 0) {
            // throw an error with status code 403 if the user is not part of the league and the league is not public
            throw new Error('You do not have permission to view this team', { statusCode: 403 });
        }

        return result[0][0];
    }

    static async getTeamRoster(user_id, team_id) {
        // check if the team exists in the database
        const query = 'SELECT * FROM pwhlfantasy.roster_entries WHERE team_id = ?';
        const result = await pool.query(query, [team_id]);

        if (result.length === 0) throw new Error('Team not found', { statusCode: 404 });

        // check if the team is part of a league that the user is part of
        const query2 = 'SELECT * FROM pwhlfantasy.leagues WHERE id = ? AND user_id = ?';
        const result2 = await pool.query(query2, [result[0][0].league_id, user_id]);

        // check if the team is on in a league that is public
        const query3 = 'SELECT * FROM pwhlfantasy.leagues WHERE id = ? AND is_public = 1';
        const result3 = await pool.query(query3, [result[0][0].league_id]);

        if (result2.length === 0 && result3.length === 0) throw new Error('You do not have permission to view this team', { statusCode: 403 });

        return result[0];
    }

    static async addRosterPlayer(user_id, team_id, player_id) {
        // check if the team exists in the database
        const query = 'SELECT * FROM pwhlfantasy.roster_entries WHERE team_id = ?';
        const result = await pool.query(query, [team_id]);

        if (result.length === 0) throw new Error('Team not found', { statusCode: 404 });

        // check that the team belongs to the user
        const query2 = 'SELECT * FROM pwhlfantasy.teams WHERE id = ? AND owner_id = ?';
        const result2 = await pool.query(query2, [team_id, user_id]);

        if (result2.length === 0) throw new Error('You do not have permission to add players to this team', { statusCode: 403 });

        // both checks pass, add the player to the roster
        const query3 = 'INSERT INTO pwhlfantasy.roster_entries (team_id, owner_id) VALUES (?, ?)';
        const result3 = await pool.query(query3, [team_id, player_id]);

        return result3;
    }

}

module.exports = FantasyTeam;