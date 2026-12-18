
/*
==================================================
TUITION AND PAYMENT MODULE
SAMPLE DATA
==================================================

Student scenarios:
1. Lorenzo - Full tuition, paid.
2. Dana - Full tuition, paid.
3. Ethan - Installment, rejected receipt.
4. Sophia - Installment, pending receipt validation.
5. Nathan - Installment, pending receipt validation.

Admin/Treasury personnel:
- Angela Reyes
- Michael Santos
- Patricia Garcia
*/


// ==========================================
// STUDENT ACCOUNTS
// ==========================================

const students = [

    // ==========================================
    // STUDENT 1: FULL PAYMENT - PAID
    // ==========================================

    {
        id: "2025-1031402",
        email: "lorenzo.abad@student.edu",
        password: "Student123!",

        firstName: "Lorenzo",
        middleName: "M.",
        lastName: "Abad",
        fullName: "Lorenzo M. Abad",

        role: "student",
        course: "BS Information Technology",
        yearLevel: "2nd Year",
        enrollmentStatus: "Enrolled",

        semester: "1st Semester",
        academicYear: "2026-2027",

        tuition: 48500,
        paymentPlan: "Full Tuition",

        installments: [
            {
                name: "Full Tuition Payment",
                amount: 48500,
                dueDate: "2026-08-12",
                status: "Approved"
            }
        ],

        receipts: []
    },


    // ==========================================
    // STUDENT 2: FULL PAYMENT - PAID
    // ==========================================

    {
        id: "2025-1031478",
        email: "dana.castillo@student.edu",
        password: "Student123!",

        firstName: "Dana Mae",
        middleName: "R.",
        lastName: "Castillo",
        fullName: "Dana Mae R. Castillo",

        role: "student",
        course: "BS Information Technology",
        yearLevel: "2nd Year",
        enrollmentStatus: "Enrolled",

        semester: "1st Semester",
        academicYear: "2026-2027",

        tuition: 48500,
        paymentPlan: "Full Tuition",

        installments: [
            {
                name: "Full Tuition Payment",
                amount: 48500,
                dueDate: "2026-08-12",
                status: "Approved"
            }
        ],

        receipts: [
            {
                id: "REC-002",
                installment: "Full Tuition Payment",
                amount: 48500,
                paymentMethod: "Bank Transfer",
                submittedDate: "2026-08-10",
                status: "Approved",
                rejectionReason: ""
            }
        ]
    },


    // ==========================================
    // STUDENT 3: INSTALLMENT - REJECTED RECEIPT
    // ==========================================

    {
        id: "2025-1031503",
        email: "ethan.dizon@student.edu",
        password: "Student123!",

        firstName: "Ethan",
        middleName: "P.",
        lastName: "Dizon",
        fullName: "Ethan P. Dizon",

        role: "student",
        course: "BS Computer Engineering",
        yearLevel: "2nd Year",
        enrollmentStatus: "Enrolled",

        semester: "1st Semester",
        academicYear: "2026-2027",

        tuition: 52000,
        paymentPlan: "Installment",

        installments: [
            {
                name: "Down Payment",
                amount: 15000,
                dueDate: "2026-08-12",
                status: "Approved"
            },
            {
                name: "Prelim Installment",
                amount: 12000,
                dueDate: "2026-11-28",
                status: "Rejected"
            },
            {
                name: "Midterm Installment",
                amount: 12500,
                dueDate: "2026-12-15",
                status: "Upcoming"
            },
            {
                name: "Finals Installment",
                amount: 12500,
                dueDate: "2027-01-12",
                status: "Upcoming"
            }
        ],

        receipts: [
            {
                id: "REC-003",
                installment: "Prelim Installment",
                amount: 12000,
                paymentMethod: "Bank Transfer",
                submittedDate: "2026-11-20",
                status: "Rejected",
                rejectionReason:
                    "Receipt image is unreadable. Please upload a clearer copy."
            }
        ]
    },


    // ==========================================
    // STUDENT 4: INSTALLMENT - PENDING VALIDATION
    // ==========================================

    {
        id: "2025-1031560",
        email: "sophia.mendoza@student.edu",
        password: "Student123!",

        firstName: "Sophia",
        middleName: "R.",
        lastName: "Mendoza",
        fullName: "Sophia R. Mendoza",

        role: "student",
        course: "BS Accountancy",
        yearLevel: "2nd Year",
        enrollmentStatus: "Enrolled",

        semester: "1st Semester",
        academicYear: "2026-2027",

        tuition: 50000,
        paymentPlan: "Installment",

        installments: [
            {
                name: "Down Payment",
                amount: 15000,
                dueDate: "2026-08-12",
                status: "Approved"
            },
            {
                name: "Prelim Installment",
                amount: 12000,
                dueDate: "2026-11-28",
                status: "Pending Review"
            },
            {
                name: "Midterm Installment",
                amount: 11500,
                dueDate: "2026-12-15",
                status: "Upcoming"
            },
            {
                name: "Finals Installment",
                amount: 11500,
                dueDate: "2027-01-12",
                status: "Upcoming"
            }
        ],

        receipts: [
            {
                id: "REC-004",
                installment: "Prelim Installment",
                amount: 12000,
                paymentMethod: "Bank Transfer",
                submittedDate: "2026-12-16",
                status: "Pending Review",
                rejectionReason: ""
            }
        ]
    },


    // ==========================================
    // STUDENT 5: INSTALLMENT - PENDING VALIDATION
    // ==========================================

    {
        id: "2025-1031592",
        email: "nathan.cruz@student.edu",
        password: "Student123!",

        firstName: "Nathan",
        middleName: "J.",
        lastName: "Cruz",
        fullName: "Nathan J. Cruz",

        role: "student",
        course: "BS Computer Science",
        yearLevel: "2nd Year",
        enrollmentStatus: "Enrolled",

        semester: "1st Semester",
        academicYear: "2026-2027",

        tuition: 54000,
        paymentPlan: "Installment",

        installments: [
            {
                name: "Down Payment",
                amount: 16000,
                dueDate: "2026-08-12",
                status: "Pending Review"
            },
            {
                name: "Prelim Installment",
                amount: 13000,
                dueDate: "2026-11-28",
                status: "Upcoming"
            },
            {
                name: "Midterm Installment",
                amount: 12500,
                dueDate: "2026-12-15",
                status: "Upcoming"
            },
            {
                name: "Finals Installment",
                amount: 12500,
                dueDate: "2027-01-12",
                status: "Upcoming"
            }
        ],

        receipts: [
            {
                id: "REC-005",
                installment: "Down Payment",
                amount: 16000,
                paymentMethod: "E-Wallet",
                submittedDate: "2026-12-17",
                status: "Pending Review",
                rejectionReason: ""
            }
        ]
    }

];


// ==========================================
// ADMIN / TREASURY PERSONNEL
// ==========================================

const admins = [

    {
        id: "ADM-001",
        firstName: "Angela",
        lastName: "Reyes",
        fullName: "Angela Reyes",
        email: "angela.reyes@school.edu",
        password: "Admin123!",
        role: "Admin"
    },

    {
        id: "TRS-001",
        firstName: "Michael",
        lastName: "Santos",
        fullName: "Michael Santos",
        email: "michael.santos@school.edu",
        password: "Treasury123!",
        role: "Treasury"
    },

    {
        id: "TRS-002",
        firstName: "Patricia",
        lastName: "Garcia",
        fullName: "Patricia Garcia",
        email: "patricia.garcia@school.edu",
        password: "Treasury123!",
        role: "Treasury"
    }

];


// ==========================================
// SHARE DATA WITH OTHER JAVASCRIPT FILES
// ==========================================

window.PORTAL_DATA = {
    students: students,
    treasuryPersonnel: admins
};
