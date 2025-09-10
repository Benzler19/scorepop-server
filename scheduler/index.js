const candidateScheduler = require('./candidate.scheduler');
const subCandidateScheduler = require('./sub-candidate.scheduler');

const initSchedulers = () => {
  candidateScheduler.scheduleTask();
  subCandidateScheduler.scheduleTask();
};

module.exports = {
  initSchedulers,
};
