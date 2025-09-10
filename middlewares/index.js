const authJwt = require("./authJwt");
const genLastcode = require("./genLastcode");
const exportOTP = require("./otp-email")
const checkUserOTP = require("./checkUserOTP")

module.exports = {
    authJwt,
    genLastcode,
    exportOTP,
    checkUserOTP,
};