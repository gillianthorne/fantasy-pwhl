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
}