// services/base/building.service.js
const { UserModel, PermissionModel, AttachmentModel } = require("../../models");
const APP_CONFIG = require("../../configs/app");
const jwt = require("jsonwebtoken");
const { exportOTP } = require("../../middlewares");

const Task = function (task) {
  this.task = task.task;
};
Task.checkLogin = async (data, connection) => {
  const result = await UserModel.checkLogin(data, connection)
  if (result.data.length) {
    const { user_id, role_id, role_name } = result.data[0]
    const permissions = await PermissionModel.getPermissionBy({ role_id }, connection)
    if (permissions.require) {
      result.x_access_token = jwt.sign({ user_id }, APP_CONFIG.secret, { expiresIn: 86400,})
      result.permissions_token = jwt.sign({ permissions: permissions.data }, APP_CONFIG.secret, { expiresIn: 86400 })
    }
  }
  return result
}
// const updateUserOTP = async (data, connection) => {
//   let check_user = await UserModel.checkLogin(data, connection);
//   if (check_user.data != "" && check_user.data != null) {
//     const { user_id, username } = check_user.data[0];
//     const newData = {
//       user_id: user_id,
//       username: username,
//       user_otp: data.otp,
//     };
//     let updata_user = await UserModel.updateUserOtpById(newData, connection);
//   }
// };
// const updateUserOTPRegister = async (data, connection) => {
//   let check_user = await UserModel.getUserBy(data, connection);
//   if (check_user.data != "" && check_user.data != null) {
//     const { user_id, username } = check_user.data[0];
//     const newData = {
//       user_id: user_id,
//       username: username,
//       user_otp_register: data.otp,
//     };
//     let updata_user = await UserModel.updateUserOtpById(newData, connection);
//   }
// };

// Task.checkLogin = async (data, connection) => {
//   const OTP = `${Math.floor(100000 + Math.random() * 800000)}`;
//   data.otp = OTP;
//   await updateUserOTP(data, connection);
//   let result = await UserModel.checkLogin(data, connection);
//   if (result.data != "" && result.data != null) {
//     const { user_id, username } = result.data[0];
//     exportOTP.sendOTP(username, OTP);
//     return { require: true, require_otp: true };
//   } else {
//     return { require: false, require_otp: false };
//   }
// };

// Task.Login = async (data, connection) => {
//   let result = await UserModel.Login(data, connection);
//   if (result.data != "" && result.data != null) {
//     const { user_id, username, role_id, user_otp } = result.data[0];
//     const permissions = await PermissionModel.getPermissionBy({ role_id }, connection);
//     const attachmant = await AttachmentModel.getAttachmentBy({ ref_id: user_id }, connection);
//     if (permissions.require) {
//       result.x_access_token = jwt.sign({ user_id }, APP_CONFIG.secret, { expiresIn: 86400 });
//       result.otp_token = jwt.sign({ user_otp }, APP_CONFIG.secret, { expiresIn: 15 });
//       result.user_otp = user_otp;
//       result.user_token = jwt.sign({ user: result.data }, APP_CONFIG.secret, { expiresIn: 86400 });
//       result.permissions_token = jwt.sign({ permissions: permissions.data }, APP_CONFIG.secret, { expiresIn: 86400 });
//     }
//     if (attachmant.require) {
//       result.attachmant = attachmant.data;
//     }
//   }
//   return result;
// };

Task.getCheckUser = async (data, connection) => {
  let user = await UserModel.getUserBy(data, connection);
  if (user.data.length == 1) {
    const OTP = `${Math.floor(100000 + Math.random() * 800000)}`;
    data.otp = OTP;
    await updateUserOTPRegister(data, connection);
    exportOTP.sendOTP(user.data[0].username, OTP);
    return { require: true, require_otp: true };
  } else if (user.data.length == 1) {
    return { require: true, require_otp: false };
  } else {
    return { require: false, require_otp: false };
  }
};
Task.getUserBy = (data, connection) => UserModel.getUserBy(data, connection);
Task.ForGotPassword = (data, connection) => UserModel.ForGotPassword(data, connection);
Task.getUserById = (data, connection) => UserModel.getUserById(data, connection);
Task.insertUser = (data, connection) => UserModel.insertUser(data, connection);
Task.updateUserById = (data, connection) => UserModel.updateUserById(data, connection);

Task.deleteUserById = async (data, connection) => {
  let data_user = await UserModel.deleteUserById(data, connection);
  if (data_user.ImagesToDelete.length > 0) {
    let data_att = await AttachmentModel.insertAttachment({ ImagesToDelete: data_user.ImagesToDelete }, connection);
  }
};

Task.manageUser = async (data, connection) => {
  try {
    let data_user = await UserModel.manageUser(data, connection);
    if ((data_user.data.attachment != "" && data_user.data.attachment != null) || (data_user.data.ImagesToDelete != "" && data_user.data.ImagesToDelete != null)) {
      let data_att = await AttachmentModel.insertAttachment(data_user.data, connection);
    }
  } catch (err) {
    throw err;
  }
};

module.exports = Task;
