const express = require("express");
const cors = require("cors");
const recommendationsRouter = require("./routes/recommendations");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/recommendations", recommendationsRouter);

module.exports = app;
