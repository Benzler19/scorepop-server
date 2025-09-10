const db = require("./db.json");
const pool = {
  timezone: "+7:00",
  connectionLimit: 10,
  host: "183.88.214.11",
  user: "bigdata_dev",
  port: 3309,
  password: "Thaiakitech",
  database: db.base,
  charset: "utf8mb4",
  // collation: 'utf8mb4_general_ci',
  acquireTimeout: 3000,
  multipleStatements: true,
};
module.exports = pool;
