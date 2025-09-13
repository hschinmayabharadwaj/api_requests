import User from './User.js';
import Record from './Record.js';
import Permission from './Permission.js';
import AuditLog from './AuditLog.js';

// Define associations
User.hasMany(Record, { foreignKey: 'patient_id', as: 'patientRecords' });
User.hasMany(Record, { foreignKey: 'doctor_id', as: 'doctorRecords' });
User.hasMany(AuditLog, { foreignKey: 'user_id' });

Record.belongsTo(User, { foreignKey: 'patient_id', as: 'patient' });
Record.belongsTo(User, { foreignKey: 'doctor_id', as: 'doctor' });

AuditLog.belongsTo(User, { foreignKey: 'user_id' });

export {
    User,
    Record,
    Permission,
    AuditLog
};