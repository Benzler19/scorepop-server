const { authJwt } = require("../../middlewares")

const { UserController } = require('../../controllers')

module.exports = function (app) {
    app.post('/user/Login', UserController.Login)
    app.post('/user/checkLogin', UserController.checkLogin)
    app.post('/user/getCheckUser', UserController.getCheckUser)
    app.post('/user/ForGotPassword', UserController.ForGotPassword)
    app.post('/user/getUserBy', authJwt.verifyToken, UserController.getUserBy)
    app.post('/user/getUserById', authJwt.verifyToken, UserController.getUserById)
    app.post('/user/insertUser', authJwt.verifyToken,  UserController.insertUser)
    app.post('/user/updateUserById', authJwt.verifyToken, UserController.updateUserById)
    app.post('/user/deleteUserById', authJwt.verifyToken, UserController.deleteUserById)
    app.post('/user/manageUser', authJwt.verifyToken, UserController.manageUser)
}