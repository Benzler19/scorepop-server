const { ScoreboardService } = require("../../services")

const Task = function (task) {
  this.task = task.task
}

Task.updateScoreboard = (req, res,io) =>req.useTransaction(async (connection, success, error) => {
    try {
      const result = await ScoreboardService.updateScoreboard(req.body, connection)
      io.emit('manageScoreboard', {data:result}); 
      success(result)
    } catch (err) {
      error(err)
    }
  })


module.exports = Task
