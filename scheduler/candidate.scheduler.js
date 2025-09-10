const cron = require("node-cron")
const mysql = require("mysql")
const db = require("../configs/db.json")
const { default: axios } = require("axios")
// Create a MySQL connection pool
const pool = mysql.createPool({
  timezone: "+7:00",
  connectionLimit: 10,
  host: "183.88.214.11",
  user: "bigdata_dev",
  port: 3309,
  password: "Thaiakitech",
  database: db.base,
  charset: "utf8mb4",
  acquireTimeout: 3000,
  multipleStatements: true,
})

const scheduleTask = () => {
  //*/15 * * * * * forcheck
  // 4-59/4 * * * * for prod
  cron.schedule("*/15 * * * * *", async () => {
    const url = "https://api.koratpao.go.th/election/prime"
    const key = "d84ad0d082e76296e4b82d423e1675bc32066e93eeea4f1e1d4d6c57ca3cb5b"
    try {
      const response = await axios.get(url, { headers: { "api-key": key } })
      if (response.status != 200) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const candidate = response.data
      const totalCandidate = []
      candidate.map((item) => {
        item.Candidate.map((value) => {
          const existing = totalCandidate.find((candidate) => candidate.id.slice(5) === value.id.slice(5))
          if (existing) {
            existing.score = parseInt(existing.score) + parseInt(value.score)
          } else {
            totalCandidate.push({ id: value.id, score: value.score })
          }
        })
      })
      pool.getConnection((err, connection) => {
        if (err) {
          console.error("Error getting MySQL connection:", err)
          return
        }
        let sql = ""
        candidate.map((item) => {
          if (parseInt(item.ValidBalot) + parseInt(item.VoidBallot) == item.Voter || true)
            sql += `INSERT INTO ${db["base"]}.tb_area_candidate  (area_candidate_id,valid_ballot,void_ballot,no_vote,voter) 
          VALUE (${connection.escape(item.id)},${connection.escape(item.ValidBalot)},${connection.escape(item.VoidBallot)},
          ${connection.escape(item.NoVote)},${connection.escape(item.Voter)}) as new 
          ON DUPLICATE KEY UPDATE 
          valid_ballot = new.valid_ballot,
          no_vote = new.no_vote,
          void_ballot = new.void_ballot;

          `
          item.Candidate.map(value => {
            sql+=`
                  INSERT ${db["base"]}.tb_area_score (area_score_id,candidate_id,score)
                      VALUE (${connection.escape(item.id)},${connection.escape(value.id.slice(5))},${connection.escape(value.score)}) as new
                       ON DUPLICATE KEY UPDATE 
                        score = new.score;
                        `

          })
          console.log(item.Candidate);
          
        })
        totalCandidate.map((item) => {
          sql += `UPDATE ${db["base"]}.tb_candidate SET 
                  score = ${connection.escape(item.score)}
                  WHERE candidate_number = ${connection.escape(item.id.slice(5))};
                  `
                })
                
                                  
        connection.query(sql, (err, res) => {
          if (err) {
            console.error("Database update failed:", err)
          } else {
          }
        })
        connection.release()
      })
    } catch (error) {
      console.error("Error:", error)
    }
  })
}

module.exports = {
  scheduleTask,
}
