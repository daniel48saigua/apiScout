const axios = require("axios");

async function getExternalStats() {
  const response = await axios.get(
    "https://api.football-data.org/v4/competitions"
  );

  return response.data;
}

module.exports = {
  getExternalStats
};