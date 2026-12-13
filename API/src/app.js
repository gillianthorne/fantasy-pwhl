const express = require('express');
const userRouter = require('./fantasy/routes/userRoutes.js');
const leagueRouter = require('./fantasy/routes/leagueRoutes.js');
const teamRouter = require('./fantasy/routes/teamRoutes.js');

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello, World!');
});
app.use(express.json());

// add routes here
app.use('/api/users', userRouter);
app.use('/api/leagues', leagueRouter);
app.use('/api/teams', teamRouter);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
