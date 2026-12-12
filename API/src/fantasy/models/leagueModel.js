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

    static async updateLeague(user_id, league_id, name, season_id, max_teams, max_roster_size, is_public) {
        // first we need to make sure we're the commissioner of the league
        const commissionerQuery = 'SELECT commissioner_id FROM pwhlfantasy.leagues WHERE id = ?';
        const commissionerResult = await pool.query(commissionerQuery, [league_id]);

        if (commissionerResult.length === 0) {
            // throw an error with status code 404 if the league is not found
            throw new Error('League not found', { statusCode: 404 });
        }

        if (commissionerResult[0][0].commissioner_id !== user_id) {
            // throw an error with status code 403 if the user is not the commissioner of the league
            throw new Error('You are not the commissioner of this league', { statusCode: 403 });
        }

        // then we can proceed to update the league, all fields are optional so we can just update the fields that are provided
        // if a field is not provided, we can just set it to the current value in the database
        const currentLeagueQuery = 'SELECT * FROM pwhlfantasy.leagues WHERE id = ?';
        const currentLeagueResult = await pool.query(currentLeagueQuery, [league_id]);

        if (currentLeagueResult.length === 0) {
            // throw an error with status code 404 if the league is not found
            throw new Error('League not found', { statusCode: 404 });
        }

        const currentLeague = currentLeagueResult[0][0];

        // now we go through every field and if it's not provided, we set it to the current value in the database
        name = name || currentLeague.name;
        season_id = season_id || currentLeague.season_id;
        max_teams = max_teams || currentLeague.max_teams;
        max_roster_size = max_roster_size || currentLeague.max_roster_size;
        // truthy and falsy values are annoying, because double pipes will treat false as falsy so we need an 
        // explicit undefined check for is_public, because it can be true or false, but if it's false we still 
        // want to update it
        is_public = is_public !== undefined ? is_public : currentLeague.is_public;

        const query = 'UPDATE pwhlfantasy.leagues SET name = ?, season_id = ?, max_teams = ?, max_roster_size = ?, is_public = ? WHERE id = ?';
        const result = await pool.query(query, [name, season_id, max_teams, max_roster_size, is_public, league_id]);

        if (result.affectedRows === 0) {
            // throw an error with status code 404 if the league is not found
            throw new Error('League not found or all fields are the same', { statusCode: 404 });
        }

        return result;
    }

    static async deleteLeague(user_id, league_id) {
        // first we need to make sure we're the commissioner of the league
        const commissionerQuery = 'SELECT commissioner_id FROM pwhlfantasy.leagues WHERE id = ?';
        const commissionerResult = await pool.query(commissionerQuery, [league_id]);

        if (commissionerResult.length === 0) {
            // throw an error with status code 404 if the league is not found
            throw new Error('League not found', { statusCode: 404 });
        }

        if (commissionerResult[0][0].commissioner_id !== user_id) {
            // throw an error with status code 403 if the user is not the commissioner of the league
            throw new Error('You are not the commissioner of this league', { statusCode: 403 });
        }

        const query = 'DELETE FROM pwhlfantasy.leagues WHERE id = ?';
        const result = await pool.query(query, [league_id]);

        if (result.affectedRows === 0) {
            // throw an error with status code 404 if the league is not found
            throw new Error('League not found', { statusCode: 404 });
        }

        return result;
    }

    static async joinLeague(
        user_id,
        league_id,
        team_name
    ) {
        // first we need to make sure the league exists
        const leagueQuery = 'SELECT * FROM pwhlfantasy.leagues WHERE id = ?';
        const leagueResult = await pool.query(leagueQuery, [league_id]);
``
        if (leagueResult.length === 0) {
            // throw an error with status code 404 if the league is not found
            throw new Error('League not found', { statusCode: 404 });
        }

        // then we need to make sure the user isn't already in the league
        const teamQuery = 'SELECT * FROM pwhlfantasy.teams WHERE league_id = ? AND owner_id = ?';
        const teamResult = await pool.query(teamQuery, [league_id, user_id]);

        console.log(teamResult);
        if (teamResult[0].length > 0) {
            // throw an error with status code 400 if the user is already in the league
            throw new Error('You are already in this league', { statusCode: 400 });
        }

        // then we make sure the league isn't full
        const maxTeams = leagueResult[0][0].max_teams;
        const currentTeamsQuery = 'SELECT COUNT(*) AS team_count FROM pwhlfantasy.teams WHERE league_id = ?';
        const currentTeamsResult = await pool.query(currentTeamsQuery, [league_id]);

        const currentTeams = currentTeamsResult[0][0].team_count;

        if (currentTeams >= maxTeams) {
            // throw an error with status code 400 if the league is full
            throw new Error('This league is full', { statusCode: 400 });
        }

        // then we can add the user to the league by creating a new team for them
        const query = 'INSERT INTO pwhlfantasy.teams (name, league_id, owner_id) VALUES (?, ?, ?)';
        const result = await pool.query(query, [team_name, league_id, user_id]);

        return result;
    }

    static async getTeamsInLeague(user_id, league_id) {
        // first we need to make sure the league exists - if we didn't, an array of length 0 could be returned
        // and could mean multiple things, so we need to make sure the league exists first
        const leagueQuery = 'SELECT * FROM pwhlfantasy.leagues WHERE id = ?';
        const leagueResult = await pool.query(leagueQuery, [league_id]);

        // check if the user is in the league
        const userInLeagueQuery = 'SELECT * FROM pwhlfantasy.teams WHERE league_id = ? AND owner_id = ?';
        const userInLeagueResult = await pool.query(userInLeagueQuery, [league_id, user_id]);

        if (leagueResult.length === 0) {
            // throw an error with status code 404 if the league is not found
            throw new Error('League not found', { statusCode: 404 });
        }

        // if the league is private and the user is not in the league, we throw an error with status code 403
        if ((leagueResult[0][0].is_public === 0) && (userInLeagueResult.length === 0) && (leagueResult[0][0].commissioner_id !== user_id)) {
            // throw an error with status code 403 if the league is private, we don't want random people to be able to
            // see the teams in a private league.
            throw new Error('This league is private', { statusCode: 403 });
        }

        // now we can get the teams in the league
        const teamsQuery = 'SELECT * FROM pwhlfantasy.teams WHERE league_id = ?';
        const teamsResult = await pool.query(teamsQuery, [league_id]);

        console.log(teamsResult);
        console.log(teamsResult[0]);

        // no error thrown if no teams are found, because a league can exist without any teams in it.
        return teamsResult[0];
    }

}

module.exports = League;