module.exports = (app,io) => {
    require('./base')(app,io)
    require('./master-data')(app)
}