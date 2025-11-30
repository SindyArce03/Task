const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const List = sequelize.define('List', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

List.belongsTo(User);
User.hasMany(List);

module.exports = List;
