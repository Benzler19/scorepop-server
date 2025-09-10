const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getSubCandidateBy = function getSubCandidateBy(data, connection) {
  return new Promise((resolve, reject) => {
    let condition = ""
    if (data.area != undefined && data.area != "")
      condition += `AND area = ${connection.escape(data.area)}
    `
    if (data.case_orderby == 2) {
      condition += `ORDER BY sub_candidate_number ASC,
                              runno_id ASC`
    } else if (data.case_orderby == 1) {
      condition += `ORDER BY runno_id ASC`
    } else if (data.case_orderby == 3) {
      condition += `ORDER BY CAST(score AS unsigned) DESC`
    }
    else{
      condition +=`ORDER BY area ASC`
    }
    const { filters, sorter, pagination } = connection.generatePageBy(data.params)
    let sql = `
                SELECT sub_candidate_table_uuid, first_name , lastname ,runno_id , sub_candidate_number ,file_name,area,score
                FROM ${db["base"]}.tb_sub_candidate AS tb_sub_candidate 
                WHERE ${filters}
                      ${condition}
                      ${pagination}
                  `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        if (pagination === "") {
          resolve({ data: res, require: true })
        } else {
          sql = `SELECT COUNT (*) AS total FROM tb_sub_candidate WHERE ${filters} ${condition}`
          connection.query(sql, function (err, res_total) {
            if (err) {
              reject({ data: [], require: false, err: err })
            } else {
              resolve({ data: res, total: res_total[0].total, require: true })
            }
          })
        }
      }
    })
  })
}

Task.getAreaSubCandidateBy = function getAreaSubCandidateBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT DISTINCT area AS area_array
                FROM ${db["base"]}.tb_sub_candidate 
                WHERE area IS NOT NULL AND area <> ''
                ORDER BY area;
                `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getAreaSubCandidateDataBy = function getAreaSubCandidateDataBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT area_sub_candidate_id ,valid_ballot,void_ballot, no_vote ,voter
                FROM ${db["base"]}.tb_area_sub_candidate 
                WHERE 1 
                ORDER BY area_sub_candidate_id
                `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getSubCandidateById = function getSubCandidateById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT *
                FROM ${db["base"]}.tb_sub_candidate AS tb_sub_candidate 
                WHERE sub_candidate_table_uuid = ${connection.escape(data.sub_candidate_table_uuid)} 
                `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.getSubCandidateByZoneId = function getSubCandidateByZoneId(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT *
                FROM ${db["base"]}.tb_sub_candidate  
                WHERE area = ${connection.escape(data.area)}
                ORDER BY sub_candidate_number;
                `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertSubCandidate = function insertSubCandidate(data, connection) {
  return new Promise((resolve, reject) => {
    let sub_candidate_table_uuid = uuidv4()
    let apiId = data.area + data.sub_candidate_number || null
    let sql = `INSERT INTO ${db["base"]}.tb_sub_candidate SET
                sub_candidate_table_uuid = ${connection.escape(sub_candidate_table_uuid)},
                first_name = ${connection.escape(data.first_name)},
                lastname = ${connection.escape(data.lastname)},
                runno_id = ${connection.escape(data.runno_id)},
                area = ${connection.escape(data.area)},
                file_name = ${connection.escape(data.file_name)},
                api_id = ${connection.escape(apiId)},
                sub_candidate_number = ${connection.escape(data.sub_candidate_number)}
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

Task.updateSubCandidateById = function updateSubCandidateById(data, connection) {
  return new Promise((resolve, reject) => {
    const apiId = data.area + data.sub_candidate_number || null
    let sql = `UPDATE ${db["base"]}.tb_sub_candidate SET
    first_name = ${connection.escape(data.first_name)},
    lastname = ${connection.escape(data.lastname)},
    area = ${connection.escape(data.area)},
    runno_id = ${connection.escape(data.runno_id)},
    sub_candidate_number = ${connection.escape(data.sub_candidate_number)},
    api_id = ${connection.escape(apiId)},
    file_name = ${connection.escape(data.file_name)}
    WHERE sub_candidate_table_uuid = ${connection.escape(data.sub_candidate_table_uuid)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.deleteSubCandidateById = function deleteSubCandidateById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_sub_candidate WHERE sub_candidate_table_uuid = ${connection.escape(data.sub_candidate_table_uuid)}`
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
