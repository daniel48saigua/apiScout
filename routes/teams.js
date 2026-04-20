const express = require("express");
const router = express.Router();

const controller = require("../controllers/teamController");

router.get("/", controller.getTeams);
router.post("/", controller.createTeam);

module.exports = router;