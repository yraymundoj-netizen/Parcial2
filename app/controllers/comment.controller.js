const db= require("../models");
const Comment = db.comments;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if (!req.body.username) {
        res.status(400).send({
            message: "Parametro Invalido!"
        });
        return;
    }

const comment = {
    username: req.body.username,
    commentxt: req.body.commentxt
};

Comment.create(comment)
    .then(data => {
        res.send(data);
    })
    .catch(err => {
        res.status(500).send({
            message:
                err.message || "Ha ocurrido un error al crear comentario"
        });
    });
};
exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    Comment.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving clients."
            });
        });
};


exports.findOne = (req, res) => {
    const commentid = req.params.commentid;

    Comment.findByPk(commentid)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving comment with id=" + commentid
            });
        });
};

exports.update = (req, res) => {
    const commentid = req.params.commentid;

    Comment.update(req.body, {
        where: { commentid: commentid }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "comment was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update comment with id=${commentid}. Maybe comment was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating comment with id=" + commentid
            });
        });
};

exports.delete = (req, res) => {
    const commentid = req.params.commentid;
    Comment.destroy({
        where: { commentid: commentid }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "comment was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete comment with id=${commentid}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete comment with id=" + commentid
            });
        });
};
