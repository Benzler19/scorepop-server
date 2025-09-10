const { UserService, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.Login = (req, res) => req.useConnection(async (connection, success, error) => {

    try {
        const result = await UserService.Login(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})
Task.checkLogin = (req, res) => req.useConnection(async (connection, success, error) => {
 
    try {
        const result = await UserService.checkLogin(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getCheckUser = (req, res) => req.useConnection(async (connection, success, error) => {
 
    try {
        const result = await UserService.getCheckUser(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})
Task.ForGotPassword = (req, res) => req.useConnection(async (connection, success, error) => {
 
    try {
        const result = await UserService.ForGotPassword(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getUserBy = (req, res) => req.useConnection(async (connection, success, error) => {

    try {
        const result = await UserService.getUserBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getUserById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await UserService.getUserById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updateUserById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await UserService.updateUserById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertUser = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await UserService.insertUser(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.deleteUserById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await UserService.deleteUserById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.manageUser = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await UserService.manageUser(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})


module.exports = Task