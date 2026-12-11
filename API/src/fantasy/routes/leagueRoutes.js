const express = require('express');

const {
    createLeague,
} = require('../controllers/leagueControllers.js');

const router = express.Router();

router.post('/', createLeague);