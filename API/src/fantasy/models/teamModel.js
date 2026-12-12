const pool = require('../../config/db.js');
const HttpError = require('../../utils/errorHandling.js').HttpError;

class FantasyTeam {
    static async getTeamById(user_id, team_id) {
        // check if the team exists in the database
        const query = 'SELECT * FROM pwhlfantasy.teams WHERE id = ?';
        const result = await pool.query(query, [team_id]);

        if (result.length === 0) {
            // throw an error with status code 404 if the team is not found
            throw new HttpError('Team not found', 404);
        }

        // check if the team is part of a league that the user is part of
        const query2 = `
        SELECT pwhlfantasy.leagues.id, owner_id, commissioner_id
        FROM pwhlfantasy.leagues
        LEFT JOIN pwhlfantasy.teams
            ON pwhlfantasy.leagues.id = pwhlfantasy.teams.league_id
        WHERE (owner_id = ? OR commissioner_id = ?) AND league_id = ?`;
        const result2 = await pool.query(query2, [user_id, user_id, result[0][0].league_id]);

        console.log(result2);

        // check if the team is on in a league that is public
        const query3 = 'SELECT * FROM pwhlfantasy.leagues WHERE id = ? AND is_public = 1';
        const result3 = await pool.query(query3, [result[0][0].league_id]);

        console.log(result3);

        if (result2[0].length === 0 && result3[0].length === 0) {
            // throw an error with status code 403 if the user is not part of the league and the league is not public
            throw new HttpError('You do not have permission to view this team', 403);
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

        if (result2.length === 0 && result3.length === 0) throw new HttpError('You do not have permission to view this team', 403);

        return result[0];
    }

    static async addRosterPlayer(user_id, team_id, player_id) {
        // check if the team exists in the database
        const query = 'SELECT COUNT(*) AS roster_count FROM pwhlfantasy.roster_entries WHERE team_id = ?';
        const result = await pool.query(query, [team_id]);

        if (result.length === 0) throw new HttpError('Team not found', 404);

        // check that the team belongs to the user
        const query2 = 'SELECT * FROM pwhlfantasy.teams WHERE id = ? AND owner_id = ?';
        const result2 = await pool.query(query2, [team_id, user_id]);

        if (result2.length === 0) throw new HttpError('You do not have permission to add players to this team', 403);

        // check that the roster isn't full
        const query3 = 'SELECT max_roster_size FROM pwhlfantasy.leagues JOIN pwhlfantasy.teams ON pwhlfantasy.leagues.id = pwhlfantasy.teams.league_id WHERE pwhlfantasy.teams.id = ?';
        const result3 = await pool.query(query3, [team_id]);

        if (result3[0][0].max_roster_size >= query[0][0].roster_count) throw new HttpError('Roster is full', 400);

        // check if the player is already on another team in the league
        // first get the league
        const league_id = result2[0][0].league_id;

        // then check
        const query4 = `
        SELECT pwhlfantasy.roster_entries.*, pwhlfantasy.teams.league_id
        FROM pwhlfantasy.roster_entries
        LEFT JOIN pwhlfantasy.teams
            ON pwhlfantasy.roster_entries.team_id = pwhlfantasy.teams.id
        WHERE league_id = ? 
        AND player_id = ?
        `;

        const result4 = await pool.query(query4, [league_id, player_id]);

        if (result4.length > 0) throw new HttpError('Player is already on a team in this league', 400);

        // finally, create a new roster entry
        const query5 = 'INSERT INTO roster_entries (team_id, player_id) VALUES (?, ?)';
        const result5 = await pool.query(query5, [team_id, player_id]);

        return result5;

    }

}

module.exports = FantasyTeam;