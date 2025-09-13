import bcrypt from 'bcrypt';
import sequelize from './database.js';
import User from '../models/User.js';
import Record from '../models/Record.js';
import Permission from '../models/Permission.js';
import AuditLog from '../models/AuditLog.js';
import { PERMISSIONS, ROLE_PERMISSIONS } from '../data/permissions.js';

export const initializeDatabase = async () => {
    try {
        // Force sync all models with database (this will drop and recreate tables)
        await sequelize.sync({ force: true });
        console.log('Database tables created successfully');

        // Create sample users
        const sampleUsers = [
            {
                username: 'patient1',
                password_hash: await bcrypt.hash('1234', 10),
                role: 'Patient',
                email: 'john.doe@email.com',
                full_name: 'John Doe'
            },
            {
                username: 'patient2',
                password_hash: await bcrypt.hash('1234', 10),
                role: 'Patient',
                email: 'jane.smith@email.com',
                full_name: 'Jane Smith'
            },
            {
                username: 'nurse1',
                password_hash: await bcrypt.hash('1234', 10),
                role: 'Nurse',
                email: 'sarah.nurse@hospital.com',
                full_name: 'Sarah Johnson'
            },
            {
                username: 'doctor1',
                password_hash: await bcrypt.hash('1234', 10),
                role: 'Doctor',
                email: 'dr.williams@hospital.com',
                full_name: 'Dr. Emily Williams'
            },
            {
                username: 'admin1',
                password_hash: await bcrypt.hash('1234', 10),
                role: 'Administrator',
                email: 'admin.chief@hospital.com',
                full_name: 'Admin Chief'
            }
        ];

        // Insert users
        const createdUsers = [];
        for (const userData of sampleUsers) {
            const user = await User.create(userData);
            createdUsers.push(user);
            console.log(`Created user: ${user.username} (${user.role})`);
        }

        // Initialize permissions
        const roles = ['Patient', 'Nurse', 'Doctor', 'Administrator'];
        for (const role of roles) {
            const permissions = ROLE_PERMISSIONS[role];
            for (const permission of permissions) {
                await Permission.create({ role, permission });
            }
        }
        console.log('Permissions initialized');

        // Create sample medical records
        const patient1 = createdUsers.find(u => u.username === 'patient1');
        const doctor1 = createdUsers.find(u => u.username === 'doctor1');

        if (patient1 && doctor1) {
            const record1 = await Record.create({
                patient_id: patient1.id,
                doctor_id: doctor1.id,
                diagnosis: 'Hypertension Stage 1',
                prescription: 'Lisinopril 10mg daily',
                notes: 'Blood pressure consistently elevated. Recommended lifestyle changes and medication.',
                status: 'Active'
            });

            const record2 = await Record.create({
                patient_id: patient1.id,
                doctor_id: doctor1.id,
                diagnosis: 'Common Cold',
                prescription: 'Rest and OTC medication',
                notes: 'Symptoms include congestion and mild fever. Follow-up in 1 week if symptoms persist.',
                status: 'Completed'
            });

            console.log(`Created ${2} medical records`);

            // Create sample audit logs
            await AuditLog.create({
                user_id: doctor1.id,
                action: 'VIEW_RECORDS',
                details: {
                    patient_id: patient1.id,
                    accessed: 'patient_history'
                }
            });
            console.log('Sample audit logs created');
        }

        console.log('Database initialized successfully with sample data');
    } catch (error) {
        console.error('Database initialization error:', error);
        throw error;
    }
};