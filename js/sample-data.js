
/*
==================================================
TUITION AND PAYMENT MODULE
SAMPLE DATA
==================================================
*/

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
                submittedDate: "2026-11-20",
                status: "Rejected",
                rejectionReason:
                    "Receipt image is unreadable. Please upload a clearer copy."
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
