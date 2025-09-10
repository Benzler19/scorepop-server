const { TeamModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getTeamBy = (data, connection) => TeamModel.getTeamBy(data, connection)
Task.getTeamById = (data, connection) => TeamModel.getTeamById(data, connection)
Task.insertTeam = (data, connection) => TeamModel.insertTeam(data, connection)
Task.updateTeamById = (data, connection) => TeamModel.updateTeamById(data, connection)
Task.deleteTeamById = (data, connection) => TeamModel.deleteTeamById(data, connection)
module.exports = Task
