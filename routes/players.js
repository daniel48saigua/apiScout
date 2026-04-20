const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const controller = require("../controllers/playerController");

router.get("/", controller.getPlayers);
router.post("/", auth, controller.createPlayer);

module.exports = router;