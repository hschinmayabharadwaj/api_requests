import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import User from './User.js';

const Record = sequelize.define('Record', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    patient_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: User,
            key: 'id'
        }
    },
    doctor_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: User,
            key: 'id'
        }
    },
    diagnosis: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    prescription: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    notes: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    status: {
        type: DataTypes.ENUM('Active', 'Completed', 'Cancelled'),
        defaultValue: 'Active'
    },
    created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    updated_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
});

Record.belongsTo(User, { as: 'patient', foreignKey: 'patient_id' });
Record.belongsTo(User, { as: 'doctor', foreignKey: 'doctor_id' });

export default Record;