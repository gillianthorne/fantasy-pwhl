const pool = require('../../config/db.js');

class League {
    static async createLeague(
        name,
        season_id,
        max_teams,
        max_roster_size,
        is_public,
        commissioner_id
    ) {
        // Create a new league in the database
        const query = 'INSERT INTO pwhlfantasy.leagues (name, season_id, max_teams, max_roster_size, is_public, commissioner_id) VALUES (?, ?, ?, ?, ?, ?)';
        const result = await pool.query(query, [name, season_id, max_teams, max_roster_size, is_public, commissioner_id]);
        return result;
    }

    static async getAllLeagues(
        user_id,
        season_id
    ) {
        console.log(user_id, season_id);
        // Get all leagues from the database
        // we specifically want to get the leagues that are public
        // reminder: booleans are stored as 0 and 1 in MySQL
        const seasonQuery = 'SELECT * FROM pwhldata.seasons WHERE id = ?';
        const seasonResult = await pool.query(seasonQuery, [season_id]);

        console.log(seasonResult);

        if (seasonResult.length === 0) {
            console.log('Season not found');
            // throw an error with status code 404 if the season is not found
            throw new Error('Season not found', { statusCode: 404 });
        }

        if (user_id === undefined) {
            // if the user_id is undefined (aka the user isn't logged in) i return only public leagues
            const query = `
                SELECT pwhlfantasy.leagues.*
                FROM pwhlfantasy.teams
                RIGHT JOIN pwhlfantasy.leagues
                    ON pwhlfantasy.teams.league_id = pwhlfantasy.leagues.id
                WHERE is_public = 1
                AND season_id = ?
            `;

            const result = await pool.query(query, [season_id]);

            if (result.length === 0) {
                // throw an error with status code 404 if no leagues are found
                throw new Error('No leagues found', { statusCode: 404 });
            }

            console.log(result);

            return result[0];
        } else {
            const query = `
                SELECT pwhlfantasy.leagues.*
                FROM pwhlfantasy.teams
                RIGHT JOIN pwhlfantasy.leagues
                    ON pwhlfantasy.teams.league_id = pwhlfantasy.leagues.id
                WHERE (owner_id = ?)
                OR (owner_id IS NULL AND is_public = 1)
                AND season_id = ?
            `;

            const result = await pool.query(query, [user_id, season_id]);

            if (result.length === 0) {
                // throw an error with status code 404 if no leagues are found
                throw new Error('No leagues found', { statusCode: 404 });
            }

            return result[0];
        }

    }
    
    static async getLeagueById(league_id) {
        const query = 'SELECT * FROM pwhlfantasy.leagues WHERE id = ?';
        const result = await pool.query(query, [league_id]);

        if (result.length === 0) {
            // throw an error with status code 404 if the league is not found
            throw new Error('League not found', { statusCode: 404 });
        }

        return result[0][0];
    }

    static async updateLeague(league_id, name, season_id, max_teams, max_roster_size, is_public) {
        const query = 'UPDATE pwhlfantasy.leagues SET name = ?, season_id = ?, max_teams = ?, max_roster_size = ?, is_public = ? WHERE id = ?';
        const result = await pool.query(query, [name, season_id, max_teams, max_roster_size, is_public, league_id]);

        if (result.affectedRows === 0) {
            // throw an error with status code 404 if the league is not found
            throw new Error('League not found or all fields are the same', { statusCode: 404 });
        }

        return result;
    }
}

module.exports = League;