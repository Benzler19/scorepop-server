const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}

Task.updateScoreboard = function updateScoreboard(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_ SET
    first_name = ${connection.escape(data.first_name)},
    lastname = ${connection.escape(data.lastname)},
    candidate_number = ${connection.escape(data.candidate_number)},
    file_name = ${connection.escape(data.file_name)},
    update_by =  ${connection.escape(data.update_by)},
    create_by =  ${connection.escape(data.create_by)},
    runno_id = ${connection.escape(data.runno_id)},
    create_date =  ${connection.escape(data.create_date)}
    WHERE candidate_id = ${connection.escape(data.candidate_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

module.exports = Task
