const { upload } = require("../../utils/uploads/upload-file")
const fs = require("fs")
const {
  TeamController,
  MatchController,
  HistoryController,
} = require("../../controllers")

module.exports = function (app,io) {

  app.post("/team/getTeamBy", TeamController.getTeamBy)
  app.post("/team/getTeamById", TeamController.getTeamById)
  app.post("/team/insertTeam",(req,res) => {TeamController.insertTeam(req,res,io)})
  app.post("/team/updateTeamById",(req,res) => {TeamController.updateTeamById(req,res,io)})
  app.post("/team/deleteTeamById",(req,res) => {TeamController.deleteTeamById(req,res,io)})

  app.post("/match/getMatchBy", MatchController.getMatchBy)
  app.post("/match/getMatchById", MatchController.getMatchById)
  app.post("/match/insertMatch",(req,res) => {MatchController.insertMatch(req,res,io)})
  app.post("/match/updateMatchById",(req,res) => {MatchController.updateMatchById(req,res,io)})
  app.post("/match/deleteMatchById",(req,res) => {MatchController.deleteMatchById(req,res,io)})

  app.post("/history/getHistoryBy", HistoryController.getHistoryBy)
  app.post("/history/getHistoryById", HistoryController.getHistoryById)
  app.post("/history/insertHistory",(req,res) => {HistoryController.insertHistory(req,res,io)})
  app.post("/history/updateHistoryById",(req,res) => {HistoryController.updateHistoryById(req,res,io)})
  app.post("/history/deleteHistoryById",(req,res) => {HistoryController.deleteHistoryById(req,res,io)})

  io.on("connection", (socket) => {
  // console.log("Client connected");

  socket.on("toggleView", (isCover) => {
    // ส่ง event ไปให้ทุก client ว่าสถานะเปลี่ยน
    io.emit("toggleView", isCover); // ส่งกลับให้ทุกคน (รวมถึงหน้าจอแสดงผล)
    // console.log("toggleView:", isCover);
  });

  socket.on("disconnect", () => {
    // console.log("Client disconnected");
  });
});

  
  // app.post("/upload/insertUpload", upload, function (req, res) {
  //   res.json({
  //     require: true,
  //     message: "Files uploaded successfully",
  //   })
  // })

  // app.get("/upload/getUpload/:name", function (req, res) {
  //   const name = req.params.name
  //   const filePath = "./uploads/" + name
  //   fs.readFile(filePath, (err, data) => {
  //     if (err) {
  //       res.json({ require: false })
  //     } else {
  //       res.set("Content-Type", "image/jpg")
  //       res.send(data)
  //     }
  //   })
  // })
}
