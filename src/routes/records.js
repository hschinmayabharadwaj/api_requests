import express from 'express';
import { verifyToken, checkPermission } from '../middleware/auth.js';
import { PERMISSIONS } from '../data/permissions.js';
import Record from '../models/Record.js';
import User from '../models/User.js';
import AuditLog from '../models/AuditLog.js';

const router = express.Router();

// GET /records/:patient_id
router.get('/:patient_id', 
    verifyToken, 
    async (req, res) => {
        try {
            const { patient_id } = req.params;
            const requestingUser = req.user;

            // Check permissions based on role
            if (requestingUser.role === 'Patient') {
                // Patients can only view their own records
                if (requestingUser.sub !== patient_id) {
                    return res.status(403).json({
                        message: "You can only view your own medical records"
                    });
                }
                if (!requestingUser.permissions.includes(PERMISSIONS.VIEW_OWN_RECORDS)) {
                    return res.status(403).json({
                        message: "You don't have permission to view medical records"
                    });
                }
            } else {
                // Nurses and Doctors need VIEW_PATIENT_RECORDS permission
                if (!requestingUser.permissions.includes(PERMISSIONS.VIEW_PATIENT_RECORDS)) {
                    return res.status(403).json({
                        message: "You don't have permission to view patient records"
                    });
                }
            }

            // Verify patient exists
            const patient = await User.findByPk(patient_id);
            if (!patient) {
                return res.status(404).json({
                    message: "Patient not found"
                });
            }

            // Fetch records with associated doctor information
            const records = await Record.findAll({
                where: { patient_id },
                include: [{
                    model: User,
                    as: 'doctor',
                    attributes: ['id', 'username', 'full_name', 'role']
                }],
                order: [['created_at', 'DESC']]
            });

            // Log the access
            await AuditLog.create({
                user_id: requestingUser.sub,
                action: 'VIEW_RECORDS',
                details: {
                    patient_id,
                    timestamp: new Date()
                }
            });

            res.json({
                patient_id,
                records: records.map(record => ({
                    id: record.id,
                    diagnosis: record.diagnosis,
                    prescription: record.prescription,
                    notes: record.notes,
                    status: record.status,
                    doctor: record.doctor,
                    created_at: record.created_at,
                    updated_at: record.updated_at
                }))
            });

        } catch (error) {
            console.error('Error fetching medical records:', error);
            res.status(500).json({
                message: "Error fetching medical records",
                error: error.message
            });
        }
    }
);

export default router;