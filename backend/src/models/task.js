const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./user');
const List = require('./List');

const Task = sequelize.define('Task', {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    completed: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    dueDate: {
        type: DataTypes.DATEONLY,
        allowNull: true
    },
    dueTime: {
        type: DataTypes.TIME,
        allowNull: true
    },
    isAllDay: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
});

Task.belongsTo(User);
User.hasMany(Task);

Task.belongsTo(List);
List.hasMany(Task);

module.exports = Task;
