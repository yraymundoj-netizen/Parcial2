module.exports = app => {
    const comments = require("../controllers/comment.controller.js");
    var router = require("express").Router();

    router.post("/create/", comments.create);
    router.get("/", comments.findAll);
    router.get("/:commentid", comments.findOne);
    router.put("/update/:commentid", comments.update);
    router.delete("/delete/:commentid", comments.delete);
    app.use("/api", router);
};