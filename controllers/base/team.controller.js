const { TeamService } = require("../../services")
const { checkUserOTP } = require("../../middlewares")

const Task = function (task) {
  this.task = task.task
}

Task.getTeamBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
      const result = await TeamService.getTeamBy(req.body, connection)
      success(result)
    } catch (err) {
      error(err)
    }
  })

  Task.getTeamById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
      const result = await TeamService.getTeamById(req.body, connection)
      success(result)
    } catch (err) {
      error(err)
    }
  })

Task.insertTeam = (req, res,io) => req.useTransaction(async (connection, success, error) => {
    try {
      const result = await TeamService.insertTeam(req.body, connection)
      io.emit('manageCandidate', {data:result}); 
      success(result)
    } catch (err) {
      error(err)
    }
  })

Task.updateTeamById = (req, res,io) =>req.useTransaction(async (connection, success, error) => {
    try {
      const result = await TeamService.updateTeamById(req.body, connection)
      io.emit('manageCandidate', {data:result}); 
      success(result)
    } catch (err) {
      error(err)
    }
  })

Task.deleteTeamById = (req, res) =>req.useTransaction(async (connection, success, error) => {
    try {
      await TeamService.deleteTeamById(req.body, connection)

      success()
    } catch (err) {
      error(err)
    }
  })

module.exports = Task
