// models/base/school.model.js
const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const saltRounds = 10
const bcrypt = require("bcrypt")

const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getUserBy = function getUserBy(data, connection) {
  let str_repass = ""
  if (data.username != "" && data.username != null) {
    str_repass += `AND username = ${connection.escape(data.username)}`
  }
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT 
        tb1.*,
        tb2.role_name,
        tb_attachment.attachment_id,
        tb_attachment.name
        FROM ${db["base"]}.tb_user AS tb1
        LEFT JOIN ${db["base"]}.tb_role AS tb2 ON tb1.role_id = tb2.role_id
        LEFT JOIN ${db["base"]}.tb_attachment AS tb_attachment ON tb1.user_id = tb_attachment.ref_id
        where 1
        ${str_repass}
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

Task.getUserById = function getUserById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT 
        tb1.*,
        tb2.role_name
        FROM ${db["base"]}.tb_user AS tb1
        LEFT JOIN ${db["base"]}.tb_role AS tb2 ON tb1.role_id = tb2.role_id
        WHERE tb1.user_id = 
        ${connection.escape(data.user_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

Task.insertUser = function insertUser(data, connection) {
  return new Promise((resolve, reject) => {
    const user_id = uuidv4()
    bcrypt.hash(data.password, saltRounds, function (err, hashedPassword) {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        let sql = `INSERT INTO ${db["base"]}.tb_user SET
                    user_id = ${connection.escape(user_id)},
                    username = ${connection.escape(data.username)},
                    password = ${connection.escape(hashedPassword)},
                    first_name = ${connection.escape(data.first_name)},
                    last_name = ${connection.escape(data.last_name)},
                    role_id = ${connection.escape(data.role_id)},
                    sub_unit_id = ${connection.escape(data.sub_unit_id)},
                    zone_id = ${connection.escape(data.zone_id)}
                    `
        connection.query(sql, function (err, res) {
          if (err) {
            reject({ data: [], require: false, err: err })
          } else {
            resolve({ data: [], require: true })
          }
        })
      }
    })
  })
}

Task.checkLogin = function checkLogin(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                  SELECT *
                  FROM ${db["base"]}.tb_user AS tb
                  WHERE username = ${connection.escape(data.username)};
              `
    connection.query(sql, function (err, res) {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        if (res.length === 0) {
          resolve({ data: [], require: false, err: "OTP PLS" })
        } else {
          const hashedPassword = res[0].password
          bcrypt.compare(data.password, hashedPassword, function (err, match) {
            if (err) {
              reject({ data: [], require: false, err: err })
            } else if (!match) {
              resolve({ data: [], require: false, err: "Incorrect password" })
            } else {
              res[0].password = "อยากขาวทักแชท"
              resolve({ data: res, require: true })
            }
          })
        }
      }
    })
  })
}

Task.Login = function Login(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
                  SELECT *
                  FROM ${db["base"]}.tb_user AS tb1 LEFT JOIN ${db["base"]}.tb_role as tb2 ON tb1.role_id = tb2.role_id 
                  WHERE username = ${connection.escape(data.username)} AND user_otp = ${connection.escape(data.user_otp)};
              `
    connection.query(sql, function (err, res) {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        if (res.length === 0) {
          if (data.user_otp == "" || data.user_otp == null) {
            resolve({ data: [], require: false, err: "OTP PLS" })
          } else {
            resolve({ data: [], require: false, err: "User not found" })
          }
        } else {
          const hashedPassword = res[0].password
          bcrypt.compare(data.password, hashedPassword, function (err, match) {
            if (err) {
              reject({ data: [], require: false, err: err })
            } else if (!match) {
              resolve({ data: [], require: false, err: "Incorrect password" })
            } else {
              res[0].password = "อยากขาวทักแชท"
              resolve({ data: res, require: true })
            }
          })
        }
      }
    })
  })
}

Task.ForGotPassword = function ForGotPassword(data, connection) {
  return new Promise((resolve, reject) => {
    let newPass = bcrypt.hashSync(data.password, saltRounds)
    let sql = `
              UPDATE ${db["base"]}.tb_user SET 
              password = ${connection.escape(newPass)}
              WHERE username = ${connection.escape(data.username)} AND user_otp_register = ${connection.escape(data.user_otp_register)}
            `
    connection.query(sql, function (err, res) {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true, newPass: res.changedRows == 1 ? true : false })
      }
    })
  })
}

Task.updateUserById = function updateUserById(data, connection) {
  return new Promise((resolve, reject) => {
    let str_repass = ""
    if (data.password != "" && data.password != null) {
      let newPass = bcrypt.hashSync(data.password, saltRounds)
      str_repass += `password = ${connection.escape(newPass)},`
    }
    if (data.user_otp != "" && data.user_otp != null) {
      str_repass += `user_otp = ${connection.escape(data.user_otp)},`
    }
    if (data.user_otp_register != "" && data.user_otp_register != null) {
      str_repass += `user_otp_register = ${connection.escape(data.user_otp_register)},`
    }
    let sql = `
              UPDATE ${db["base"]}.tb_user SET 
              username = ${connection.escape(data.username)}, 
              ${str_repass}
              first_name = ${connection.escape(data.first_name)}, 
              last_name = ${connection.escape(data.last_name)},
              role_id = ${connection.escape(data.role_id)},
              sub_unit_id = ${connection.escape(data.sub_unit_id)},
              zone_id = ${connection.escape(data.zone_id)}
              WHERE user_id = ${connection.escape(data.user_id)}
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

Task.updateUserOtpById = function updateUserOtpById(data, connection) {
  return new Promise((resolve, reject) => {
    let str_repass = ""
    if (data.password != "" && data.password != null) {
      let newPass = bcrypt.hashSync(data.password, saltRounds)
      str_repass += `password = ${connection.escape(newPass)},`
    }
    if (data.user_otp != "" && data.user_otp != null) {
      str_repass += `user_otp = ${connection.escape(data.user_otp)},`
    }
    if (data.user_otp_register != "" && data.user_otp_register != null) {
      str_repass += `user_otp_register = ${connection.escape(data.user_otp_register)},`
    }
    let sql = `
              UPDATE ${db["base"]}.tb_user SET 
              ${str_repass}
              username = ${connection.escape(data.username)}
              WHERE user_id = ${connection.escape(data.user_id)}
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

Task.manageUser = function manageUser(data, connection) {
  return new Promise((resolve, reject) => {
    const user_id = data.user_id ? data.user_id : uuidv4()
    const setPass = data.password ? bcrypt.hashSync(data.password, saltRounds) : ""

    let sql = `INSERT INTO ${db["base"]}.tb_user 
                    (user_id,username,${setPass ? "password," : ""}first_name,last_name,role_id,sub_unit_id,zone_id) VALUE  
                    (
                      ${connection.escape(user_id)},
                      ${connection.escape(data.username)}, 
                      ${setPass ? connection.escape(setPass) + "," : ""}
                      ${connection.escape(data.first_name)}, 
                      ${connection.escape(data.last_name)}, 
                      ${connection.escape(data.role_id)},
                      ${connection.escape(data.sub_unit_id)},
                      ${connection.escape(data.zone_id)}
                    ) AS new 
                    ON DUPLICATE KEY UPDATE
                    username = new.username,
                    ${setPass ? " password = new.password," : ""}
                    first_name = new.first_name,
                    last_name = new.last_name,
                    role_id = new.role_id,
                    sub_unit_id = new.sub_unit_id,
                    zone_id = new.zone_id
                    ;`
    connection.query(sql, function (err, res) {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: { ref_id: user_id, attachment: data.attachment, ImagesToDelete: data.ImagesToDelete }, require: true })
      }
    })
  })
}

Task.deleteUserById = function deleteUserById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_user WHERE user_id = ${connection.escape(data.user_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true, ImagesToDelete: data.ImagesToDelete || 0 })
      }
    })
  })
}

module.exports = Task
