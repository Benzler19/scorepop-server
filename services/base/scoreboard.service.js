// Models/base/room.service.js
const { ScoreboardModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.updateScoreboard = (data, connection) => ScoreboardModel.updateScoreboard(data, connection)

module.exports = Task
