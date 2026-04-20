const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", require("./routes/auth"));
app.use("/teams", require("./routes/teams"));
app.use("/players", require("./routes/players"));

app.get("/", (req, res) => {
  res.send("⚽ Football Scout API running");
});

app.listen(3000, () => console.log("Server running on 3000"));