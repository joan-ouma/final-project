const app = require("./app");
const config = require("./config");
const connectDatabase = require("./config/database");

const start = async () => {
  await connectDatabase();

  app.listen(config.port, () => {
    console.log(`NutriSense API listening on port ${config.port}`);
  });
};

if (require.main === module) {
  start();
}

module.exports = { start };
