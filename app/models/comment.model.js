module.exports = (sequelize, Sequelize) => {
    
    const Comment = sequelize.define("comment", {
        commentid: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        username: {
            type: Sequelize.STRING,
            allowNull: false
        },
        commentxt: {
            type: Sequelize.TEXT,
            allowNull: false
        }
    });
    return Comment;
};