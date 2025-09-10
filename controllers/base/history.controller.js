const { HistoryService } = require("../../services")
const { checkUserOTP } = require("../../middlewares")

const Task = function (task) {
  this.task = task.task
}

Task.getHistoryBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
      const result = await HistoryService.getHistoryBy(req.body, connection)
      success(result)
    } catch (err) {
      error(err)
    }
  })

  Task.getHistoryById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
      const result = await HistoryService.getHistoryById(req.body, connection)
      success(result)
    } catch (err) {
      error(err)
    }
  })

Task.insertHistory = (req, res,io) => req.useTransaction(async (connection, success, error) => {
    try {
      const result = await HistoryService.insertHistory(req.body, connection)
      io.emit('manageCandidate', {data:result}); 
      success(result)
    } catch (err) {
      error(err)
    }
  })

Task.updateHistoryById = (req, res,io) =>req.useTransaction(async (connection, success, error) => {
    try {
      const result = await HistoryService.updateHistoryById(req.body, connection)
      io.emit('manageCandidate', {data:result}); 
      success(result)
    } catch (err) {
      error(err)
    }
  })

Task.deleteHistoryById = (req, res) =>req.useTransaction(async (connection, success, error) => {
    try {
      await HistoryService.deleteHistoryById(req.body, connection)

      success()
    } catch (err) {
      error(err)
    }
  })

module.exports = Task
