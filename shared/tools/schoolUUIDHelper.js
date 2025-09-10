let school_table_uuid
let check_school_table_uuid
let check_academic_year_table_uuid
let check_year_term
function setSchoolUUID(uuid) {
  school_table_uuid = uuid
}

function getSchoolUUID() {
  return school_table_uuid
}

function setCheckSchoolUUID(uuid) {
    check_school_table_uuid = uuid
}

function getCheckSchoolUUID() {
  return check_school_table_uuid
}

function setCheckacAdemicYearUUID(uuid) {
  check_academic_year_table_uuid = uuid
}

function getCheckacAdemicYearUUID() {
return check_academic_year_table_uuid
}

function setCheckYearTermUUID(uuid) {
  check_year_term = uuid
}

function getCheckYearTermUUID() {
return check_year_term
}

function setCheckCreateDateUUID(uuid) {
  check_create_date = uuid
}

function getCheckCreateDateUUID() {
return check_create_date
}

module.exports = {
  setSchoolUUID,
  getSchoolUUID,
  setCheckSchoolUUID,
  getCheckSchoolUUID,
  setCheckacAdemicYearUUID,
  getCheckacAdemicYearUUID,
  setCheckYearTermUUID,
  getCheckYearTermUUID,
  setCheckCreateDateUUID,
  getCheckCreateDateUUID,
}
