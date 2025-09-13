import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import User from './User.js';

const Permission = sequelize.define('Permission', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    role: {
        type: DataTypes.ENUM('Patient', 'Nurse', 'Doctor', 'Administrator'),
        allowNull: false
    },
    permission: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

export default Permission;