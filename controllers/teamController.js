const { teams } = require("../data/mockDb");

const getTeams = (req, res) => {
  res.json(teams);
};

const createTeam = (req, res) => {
  const team = {
    id: teams.length + 1,
    name: req.body.name,
    country: req.body.country
  };

  teams.push(team);
  res.json(team);
};

module.exports = {
  getTeams,
  createTeam
};