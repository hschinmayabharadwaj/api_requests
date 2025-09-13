-- Sample data for medical records system

-- Reset tables
TRUNCATE users, records, audit_logs, permissions CASCADE;

-- Insert Users
INSERT INTO users (username, password_hash, role, email, full_name) VALUES
-- Patients
('patient1', '$2b$10$YourHashHere', 'Patient', 'john.doe@email.com', 'John Doe'),
('patient2', '$2b$10$YourHashHere', 'Patient', 'jane.smith@email.com', 'Jane Smith'),
('patient3', '$2b$10$YourHashHere', 'Patient', 'bob.wilson@email.com', 'Bob Wilson'),

-- Nurses
('nurse1', '$2b$10$YourHashHere', 'Nurse', 'sarah.nurse@hospital.com', 'Sarah Johnson'),
('nurse2', '$2b$10$YourHashHere', 'Nurse', 'mike.nurse@hospital.com', 'Mike Brown'),

-- Doctors
('doctor1', '$2b$10$YourHashHere', 'Doctor', 'dr.williams@hospital.com', 'Dr. Emily Williams'),
('doctor2', '$2b$10$YourHashHere', 'Doctor', 'dr.anderson@hospital.com', 'Dr. James Anderson'),

-- Administrators
('admin1', '$2b$10$YourHashHere', 'Administrator', 'admin.chief@hospital.com', 'Admin Chief');

-- Insert Medical Records
INSERT INTO records (patient_id, doctor_id, diagnosis, prescription, notes, status, created_at, updated_at) VALUES
-- John Doe's records
(1, 6, 'Hypertension Stage 1', 'Lisinopril 10mg daily', 'Blood pressure consistently elevated. Recommended lifestyle changes and medication.', 'Active', NOW(), NOW()),
(1, 6, 'Common Cold', 'Rest and OTC medication', 'Symptoms include congestion and mild fever. Follow-up in 1 week if symptoms persist.', 'Completed', NOW() - INTERVAL '2 months', NOW() - INTERVAL '2 months'),

-- Jane Smith's records
(2, 7, 'Type 2 Diabetes', 'Metformin 500mg twice daily', 'Initial diagnosis. Patient educated about diet and exercise. Schedule follow-up in 3 months.', 'Active', NOW() - INTERVAL '1 month', NOW() - INTERVAL '1 month'),
(2, 6, 'Seasonal Allergies', 'Cetirizine 10mg daily', 'Experiencing seasonal allergies. Prescribed antihistamine.', 'Active', NOW() - INTERVAL '15 days', NOW() - INTERVAL '15 days'),

-- Bob Wilson's records
(3, 7, 'Lower Back Pain', 'Ibuprofen 400mg as needed', 'Physical therapy recommended. Provided exercises for home treatment.', 'Active', NOW() - INTERVAL '1 week', NOW() - INTERVAL '1 week');

-- Insert Permissions (based on roles)
INSERT INTO permissions (role, permission) VALUES
-- Patient Permissions
('Patient', 'view_own_records'),
('Patient', 'book_appointment'),
('Patient', 'view_products'),

-- Nurse Permissions
('Nurse', 'view_patient_records'),
('Nurse', 'update_vitals'),
('Nurse', 'manage_appointments'),
('Nurse', 'view_products'),

-- Doctor Permissions
('Doctor', 'view_patient_records'),
('Doctor', 'update_patient_records'),
('Doctor', 'prescribe_medicine'),
('Doctor', 'update_diagnosis'),
('Doctor', 'manage_appointments'),
('Doctor', 'view_products'),

-- Administrator Permissions
('Administrator', 'view_patient_records'),
('Administrator', 'update_patient_records'),
('Administrator', 'prescribe_medicine'),
('Administrator', 'update_diagnosis'),
('Administrator', 'manage_appointments'),
('Administrator', 'view_products'),
('Administrator', 'manage_users'),
('Administrator', 'manage_roles');

-- Insert some sample audit logs
INSERT INTO audit_logs (user_id, action, details, timestamp) VALUES
(6, 'VIEW_RECORDS', '{"patient_id": 1, "accessed": "patient_history"}', NOW() - INTERVAL '1 day'),
(6, 'UPDATE_DIAGNOSIS', '{"patient_id": 1, "record_id": 1}', NOW() - INTERVAL '1 day'),
(4, 'UPDATE_VITALS', '{"patient_id": 2, "vitals": "BP, temperature"}', NOW() - INTERVAL '2 days'),
(7, 'PRESCRIBE_MEDICINE', '{"patient_id": 3, "prescription": "pain medication"}', NOW() - INTERVAL '3 days'),
(8, 'MANAGE_USERS', '{"action": "create_user", "user_type": "nurse"}', NOW() - INTERVAL '1 week');