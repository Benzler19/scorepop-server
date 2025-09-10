const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}

Task.getMatchBy = function getMatchBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT *
                FROM ${db["base"]}.tb_match AS tb1 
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

Task.getMatchById = function getMatchById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT * FROM ${db["base"]}.tb_match AS tb1 
        WHERE tb1.match_table_uuid = 
        ${connection.escape(data.match_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertMatch = function insertMatch(data, connection) {
  return new Promise((resolve, reject) => {
    let match_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_match SET
                match_table_uuid = ${connection.escape(match_table_uuid)},
                team_a = ${connection.escape(data.team_a)},
                team_b = ${connection.escape(data.team_b)},
                score_a = ${connection.escape(data.score_a)},
                score_b = ${connection.escape(data.score_b)},
                set_a = ${connection.escape(data.set_a)},
                set_b = ${connection.escape(data.set_b)},
                team_win = ${connection.escape(data.team_win)},
                type = ${connection.escape(data.type)},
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

Task.updateMatchById = function updateMatchById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_match SET
    team_a = ${connection.escape(data.team_a)},
    team_b = ${connection.escape(data.team_b)},
    score_a = ${connection.escape(data.score_a)},
    score_b = ${connection.escape(data.score_b)},
    set_a = ${connection.escape(data.set_a)},
    set_b = ${connection.escape(data.set_b)},
    team_win = ${connection.escape(data.team_win)},
    type = ${connection.escape(data.type)},
    update_date = now()
    WHERE match_table_uuid = ${connection.escape(data.match_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteMatchById = function deleteMatchById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_match WHERE match_table_uuid = ${connection.escape(data.match_table_uuid)}`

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
