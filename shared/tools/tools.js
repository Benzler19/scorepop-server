let getCondition = (school_table_uuid) => {
  try {
    if (school_table_uuid != undefined) {
      let sqlCommand = "AND tb1.school_table_uuid IN (" + school_table_uuid + ")"
      return sqlCommand
    } else {
      return ""
    }
  } catch (e) {
    throw new Error(e.message)
  }
}

let getCheckCondition = (check_school_table_uuid) => {
  if (check_school_table_uuid != undefined) {
      return "AND tb1.school_table_uuid IN (" + check_school_table_uuid + ")";
  } else {
      return "";
  }
};

let getCheckacAdemicYear = (check_academic_year_table_uuid) => {
  if (check_academic_year_table_uuid) {
      return "AND tb1.academic_year_table_uuid IN (" + check_academic_year_table_uuid + ")";
  } else {
      return "";
  }
};

let getCheckacYearTerm = (check_year_term) => {
  if (check_year_term) {
      return check_year_term;
  } else {
      return "";
  }
};

module.exports = {
  getCondition,
  getCheckCondition,
  getCheckacAdemicYear,
  getCheckacYearTerm,
}
