// Models/base/room.service.js
const { SubCandidateModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getSubCandidateBy = (data, connection) => SubCandidateModel.getSubCandidateBy(data, connection)
Task.getSubCandidateById = (data, connection) => SubCandidateModel.getSubCandidateById(data, connection)
Task.getAreaSubCandidateBy= (data, connection) => SubCandidateModel.getAreaSubCandidateBy(data, connection)
Task.getAreaSubCandidateDataBy= (data, connection) => SubCandidateModel.getAreaSubCandidateDataBy(data, connection)
Task.getSubCandidateByZoneId = (data, connection) => SubCandidateModel.getSubCandidateByZoneId(data, connection)
Task.insertSubCandidate = (data, connection) => SubCandidateModel.insertSubCandidate(data, connection)
Task.updateSubCandidateById = (data, connection) => SubCandidateModel.updateSubCandidateById(data, connection)
Task.deleteSubCandidateById = (data, connection) => SubCandidateModel.deleteSubCandidateById(data, connection)
module.exports = Task
