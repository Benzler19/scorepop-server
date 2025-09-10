const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}

Task.getHistoryBy = function getHistoryBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT *
                FROM ${db["base"]}.tb_history AS tb1 
                WHERE true `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getHistoryById = function getHistoryById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT * FROM ${db["base"]}.tb_history AS tb1 
        WHERE tb1.history_table_uuid = 
        ${connection.escape(data.history_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertHistory = function insertHistory(data, connection) {
  return new Promise((resolve, reject) => {
    let history_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_history SET
                history_table_uuid = ${connection.escape(history_table_uuid)},
                match_table_uuid = ${connection.escape(data.match_table_uuid)},
                team_win = ${connection.escape(data.team_win)},
                score_win = ${connection.escape(data.score_win)},
                score_lose = ${connection.escape(data.score_lose)},
                is_active = true,
                create_date = now()
            `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: { insertId: res.insertId }, require: true })
      }
    })
  })
}

Task.updateHistoryById = function updateHistoryById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_history SET
    match_table_uuid = ${connection.escape(data.match_table_uuid)},
    team_win = ${connection.escape(data.team_win)},
    score_win = ${connection.escape(data.score_win)},
    score_lose = ${connection.escape(data.score_lose)},
    update_date = now()
    WHERE history_table_uuid = ${connection.escape(data.history_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteHistoryById = function deleteHistoryById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_history WHERE history_table_uuid = ${connection.escape(data.history_table_uuid)}`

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
