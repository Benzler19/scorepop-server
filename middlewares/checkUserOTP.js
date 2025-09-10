// กำหนดค่าการเชื่อมต่อกับ MySQL
const db = require("../configs/db.json");

module.exports = {
  selectData: async (data, connection) => {
    try {
      const sql = `
        SELECT
          tb1.*
        FROM ${db["base"]}.tb_user AS tb1
        WHERE 1
          AND tb1.username = "${data.username}"
          AND tb1.user_otp = "${data.user_otp}"
      `;

      const rows = await executeQuery(connection, sql);
      return rows.length > 0;
    } catch (error) {
      console.error("Error in selectData:", error);
      throw error;
    }
  },

  dataUserCheck: async (req, connection) => {
    try {
      const username = req.headers["username"];
      const user_otp = req.headers["user-otp"];
      const data = { username, user_otp };
      const checkUO = await module.exports.selectData(data, connection);

      return checkUO;
    } catch (error) {
      console.error("Error in dataUserCheck:", error);
      throw error;
    }
  },
};

async function executeQuery(connection, sql) {
  return new Promise((resolve, reject) => {
    connection.query(sql, (err, res) => {
      if (err) {
        reject(err);
      } else {
        resolve(res);
      }
    });
  });
}
