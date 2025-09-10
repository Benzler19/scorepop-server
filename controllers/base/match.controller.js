const { MatchService } = require("../../services")
const { checkUserOTP } = require("../../middlewares")

const Task = function (task) {
  this.task = task.task
}

Task.getMatchBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
      const result = await MatchService.getMatchBy(req.body, connection)
      success(result)
    } catch (err) {
      error(err)
    }
  })

  Task.getMatchById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
      const result = await MatchService.getMatchById(req.body, connection)
      success(result)
    } catch (err) {
      error(err)
    }
  })

Task.insertMatch = (req, res,io) => req.useTransaction(async (connection, success, error) => {
    try {
      const result = await MatchService.insertMatch(req.body, connection)
      io.emit('manageCandidate', {data:result}); 
      success(result)
    } catch (err) {
      error(err)
    }
  })

Task.updateMatchById = (req, res,io) =>req.useTransaction(async (connection, success, error) => {
    try {
      const result = await MatchService.updateMatchById(req.body, connection)
      io.emit('scoreUpdate', {data:result}); 
      success(result)
    } catch (err) {
      error(err)
    }
  })

Task.deleteMatchById = (req, res) =>req.useTransaction(async (connection, success, error) => {
    try {
      await MatchService.deleteMatchById(req.body, connection)

      success()
    } catch (err) {
      error(err)
    }
  })

module.exports = Task
