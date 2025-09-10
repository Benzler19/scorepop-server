const { MatchModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getMatchBy = (data, connection) => MatchModel.getMatchBy(data, connection)
Task.getMatchById = (data, connection) => MatchModel.getMatchById(data, connection)
Task.insertMatch = (data, connection) => MatchModel.insertMatch(data, connection)
Task.updateMatchById = (data, connection) => MatchModel.updateMatchById(data, connection)
Task.deleteMatchById = (data, connection) => MatchModel.deleteMatchById(data, connection)
module.exports = Task
