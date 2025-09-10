const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}

Task.getTeamBy = function getTeamBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                SELECT *
                FROM ${db["base"]}.tb_team AS tb1 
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

Task.getTeamById = function getTeamById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT * FROM ${db["base"]}.tb_team AS tb1 
        WHERE tb1.team_table_uuid = 
        ${connection.escape(data.team_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertTeam = function insertTeam(data, connection) {
  return new Promise((resolve, reject) => {
    let team_table_uuid = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_team SET
                team_table_uuid = ${connection.escape(team_table_uuid)},
                team_name = ${connection.escape(data.team_name)},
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

Task.updateTeamById = function updateTeamById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_team SET
    team_name = ${connection.escape(data.team_name)},
    update_date = now()
    WHERE team_table_uuid = ${connection.escape(data.team_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteTeamById = function deleteTeamById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_team WHERE team_table_uuid = ${connection.escape(data.team_table_uuid)}`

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
