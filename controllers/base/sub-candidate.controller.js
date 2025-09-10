const { SubCandidateService } = require("../../services")

const Task = function (task) {
  this.task = task.task
}

Task.getSubCandidateBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
      const result = await SubCandidateService.getSubCandidateBy(req.body, connection)
      success(result)
    } catch (err) {
      error(err)
    }
  })
  Task.getAreaSubCandidateDataBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
      const result = await SubCandidateService.getAreaSubCandidateDataBy(req.body, connection)
      success(result)
    } catch (err) {
      error(err)
    }
  })

Task.getSubCandidateByZoneId = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
      const result = await SubCandidateService.getSubCandidateByZoneId(req.body, connection)

      success(result)
    } catch (err) {
      error(err)
    }
  })

  Task.getAreaSubCandidateBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
      const result = await SubCandidateService.getAreaSubCandidateBy(req.body, connection)

      success(result)
    } catch (err) {
      error(err)
    }
  })
Task.getSubCandidateById = (req, res) =>req.useConnection(async (connection, success, error) => {
    try {
      const result = await SubCandidateService.getSubCandidateById(req.body, connection)

      success(result)
    } catch (err) {
      error(err)
    }
  })
Task.updateSubCandidateById = (req, res,io) =>req.useTransaction(async (connection, success, error) => {
    try {
      const result = await SubCandidateService.updateSubCandidateById(req.body, connection)
      io.emit('manageSubCandidate', req.body.area); 
      success(result)
    } catch (err) {
      error(err)
    }
  })
Task.insertSubCandidate = (req, res,io) => req.useTransaction(async (connection, success, error) => {
    try {
      const result = await SubCandidateService.insertSubCandidate(req.body, connection)
      io.emit('manageSubCandidate', req.body.area); 
      success(result)
    } catch (err) {
      error(err)
    }
  })
Task.deleteSubCandidateById = (req, res) =>req.useTransaction(async (connection, success, error) => {
    try {
      await SubCandidateService.deleteSubCandidateById(req.body, connection)

      success()
    } catch (err) {
      error(err)
    }
  })

module.exports = Task
