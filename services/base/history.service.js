const { HistoryModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getHistoryBy = (data, connection) => HistoryModel.getHistoryBy(data, connection)
Task.getHistoryById = (data, connection) => HistoryModel.getHistoryById(data, connection)
Task.insertHistory = (data, connection) => HistoryModel.insertHistory(data, connection)
Task.updateHistoryById = (data, connection) => HistoryModel.updateHistoryById(data, connection)
Task.deleteHistoryById = (data, connection) => HistoryModel.deleteHistoryById(data, connection)
module.exports = Task
