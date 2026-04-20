const { players } = require("../data/mockDb");

const getPlayers = (req, res) => {
  res.json(players);
};

const createPlayer = (req, res) => {
  const player = {
    id: players.length + 1,
    name: req.body.name,
    teamId: req.body.teamId,
    rating: req.body.rating
  };

  players.push(player);
  res.json(player);
};

module.exports = {
  getPlayers,
  createPlayer
};