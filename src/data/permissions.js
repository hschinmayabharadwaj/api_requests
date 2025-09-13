export const PERMISSIONS = {
    VIEW_OWN_RECORDS: 'view_own_records',
    VIEW_PATIENT_RECORDS: 'view_patient_records',
    UPDATE_PATIENT_RECORDS: 'update_patient_records',
    PRESCRIBE_MEDICINE: 'prescribe_medicine',
    UPDATE_DIAGNOSIS: 'update_diagnosis',
    MANAGE_APPOINTMENTS: 'manage_appointments',
    BOOK_APPOINTMENT: 'book_appointment',
    UPDATE_VITALS: 'update_vitals',
    MANAGE_USERS: 'manage_users',
    MANAGE_ROLES: 'manage_roles',
    VIEW_PRODUCTS: 'view_products',
    MANAGE_PRODUCTS: 'manage_products',
    VIEW_RECORDS: 'view_records'
};

export const ROLE_PERMISSIONS = {
    Patient: [
        PERMISSIONS.VIEW_OWN_RECORDS,
        PERMISSIONS.BOOK_APPOINTMENT,
        PERMISSIONS.VIEW_PRODUCTS
    ],
    Nurse: [
        PERMISSIONS.VIEW_PATIENT_RECORDS,
        PERMISSIONS.UPDATE_VITALS,
        PERMISSIONS.MANAGE_APPOINTMENTS,
        PERMISSIONS.VIEW_PRODUCTS
    ],
    Doctor: [
        PERMISSIONS.VIEW_PATIENT_RECORDS,
        PERMISSIONS.UPDATE_PATIENT_RECORDS,
        PERMISSIONS.PRESCRIBE_MEDICINE,
        PERMISSIONS.UPDATE_DIAGNOSIS,
        PERMISSIONS.MANAGE_APPOINTMENTS,
        PERMISSIONS.VIEW_PRODUCTS
    ],
    Administrator: Object.values(PERMISSIONS) // Administrators have all permissions
};