
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. CHECK THE LOGIN SESSION
    // ==========================================

    const savedUser =
        sessionStorage.getItem("currentUser") ||
        localStorage.getItem("currentUser");

    // If no user is logged in, return to login.
    if (!savedUser) {
        window.location.replace("../index.html");
        return;
    }

    let loggedInUser;

    try {
        loggedInUser = JSON.parse(savedUser);
    } catch (error) {

        sessionStorage.removeItem("currentUser");
        localStorage.removeItem("currentUser");

        window.location.replace("../index.html");
        return;
    }

    // Only student accounts can access this dashboard.
    if (
        !loggedInUser ||
        !loggedInUser.role ||
        loggedInUser.role.toLowerCase() !== "student"
    ) {
        window.location.replace("../index.html");
        return;
    }


    // ==========================================
    // 2. CHECK THE SAMPLE DATA
    // ==========================================

    if (
        !window.PORTAL_DATA ||
        !Array.isArray(window.PORTAL_DATA.students)
    ) {
        alert("Student data could not be loaded. Please check sample-data.js.");
        console.error("PORTAL_DATA.students is missing.");
        return;
    }

    // Find the student who actually logged in.
    const currentStudent = window.PORTAL_DATA.students.find(
        function (student) {
            return student.id === loggedInUser.id;
        }
    );

    if (!currentStudent) {

        alert("Student account could not be found.");

        sessionStorage.removeItem("currentUser");
        localStorage.removeItem("currentUser");

        window.location.replace("../index.html");
        return;
    }


    // ==========================================
    // 3. HELPER FUNCTIONS
    // ==========================================

    // Format Philippine Peso.
    function formatCurrency(amount) {

        return new Intl.NumberFormat("en-PH", {
            style: "currency",
            currency: "PHP"
        }).format(Number(amount) || 0);

    }


    // Format dates.
    function formatDate(date) {

        if (!date) {
            return "N/A";
        }

        const parsedDate = new Date(date + "T00:00:00");

        if (isNaN(parsedDate.getTime())) {
            return "N/A";
        }

        return parsedDate.toLocaleDateString("en-PH", {
            month: "short",
            day: "numeric",
            year: "numeric"
        });

    }


    // Get the student's full name.
    function getFullName(student) {

        if (student.fullName) {
            return student.fullName;
        }

        return [
            student.firstName,
            student.middleName,
            student.lastName
        ].filter(Boolean).join(" ");

    }


    // Get the student's course.
    function getCourse(student) {

        return student.course ||
               student.program ||
               "Course not specified";

    }


    // Get the student's installments.
    function getInstallments(student) {

        if (
            Array.isArray(student.installments) &&
            student.installments.length > 0
        ) {
            return student.installments;
        }

        // Support older sample records that use amountPaid.
        if (Number(student.amountPaid) > 0) {

            return [
                {
                    name: "Recorded Payment",
                    amount: Number(student.amountPaid),
                    dueDate: "",
                    status: "Approved"
                }
            ];
        }

        return [];

    }


    // Get the student's receipts.
    function getReceipts(student) {

        return Array.isArray(student.receipts)
            ? student.receipts
            : [];

    }


    // ==========================================
    // 4. CALCULATE PAYMENT INFORMATION
    // ==========================================

    function calculatePayment(student) {

        const installments = getInstallments(student);
        const receipts = getReceipts(student);

        // Only approved installments count as paid.
        const approvedPayments = installments
            .filter(function (item) {
                return item.status.toLowerCase() === "approved";
            })
            .reduce(function (total, item) {
                return total + Number(item.amount || 0);
            }, 0);


        // Calculate receipts awaiting review.
        const pendingPayments = receipts
            .filter(function (receipt) {
                return receipt.status.toLowerCase().includes("pending");
            })
            .reduce(function (total, receipt) {
                return total + Number(receipt.amount || 0);
            }, 0);


        // Calculate remaining tuition.
        const remainingBalance = Math.max(
            0,
            Number(student.tuition) - approvedPayments
        );


        // Calculate payment progress.
        const percentage = Number(student.tuition) > 0
            ? Math.min(
                100,
                Math.round(
                    (approvedPayments / Number(student.tuition)) * 100
                )
            )
            : 0;


        return {
            approvedPayments,
            pendingPayments,
            remainingBalance,
            percentage
        };

    }


    // ==========================================
    // 5. UPDATE STUDENT INFORMATION
    // ==========================================

    function updateStudentInformation(student) {

        document.getElementById("studentName").textContent =
            getFullName(student);

        document.getElementById("welcomeMessage").textContent =
            `Welcome back, ${student.firstName}!`;

        document.getElementById("studentDetails").textContent =
            `${getFullName(student)} | ${student.id} | ${getCourse(student)}`;

        document.getElementById("semesterBadge").textContent =
            `${student.semester || "Semester not specified"}, A.Y. ${student.academicYear || "Academic year not specified"}`;

    }


    // ==========================================
    // 6. UPDATE TUITION SUMMARY
    // ==========================================

    function updateTuitionSummary(student) {

        const payment = calculatePayment(student);

        document.getElementById("totalTuition").textContent =
            formatCurrency(student.tuition);

        document.getElementById("amountPaid").textContent =
            formatCurrency(payment.approvedPayments);

        document.getElementById("pendingReview").textContent =
            formatCurrency(payment.pendingPayments);

        document.getElementById("remainingBalance").textContent =
            formatCurrency(payment.remainingBalance);

        document.getElementById("progressPercentage").textContent =
            `${payment.percentage}% of tuition paid`;

        document.getElementById("progressFill").style.width =
            `${payment.percentage}%`;

        document.getElementById("progressDetails").textContent =
            `Paid ${formatCurrency(payment.approvedPayments)} | Pending ${formatCurrency(payment.pendingPayments)} | Remaining ${formatCurrency(payment.remainingBalance)}`;

        document.getElementById("pendingAmount").textContent =
            payment.pendingPayments > 0
                ? `${formatCurrency(payment.pendingPayments)} awaiting review`
                : "No pending receipts";

    }


    // ==========================================
    // 7. FIND THE NEXT PAYMENT
    // ==========================================

    function updateNextDueDate(student) {

        const nextPayment = getInstallments(student).find(
            function (item) {
                return item.status.toLowerCase() === "upcoming";
            }
        );

        const dateElement =
            document.getElementById("nextDueDate");

        const amountElement =
            document.getElementById("nextDueAmount");

        if (nextPayment) {

            dateElement.textContent =
                formatDate(nextPayment.dueDate);

            amountElement.textContent =
                `${nextPayment.name} - ${formatCurrency(nextPayment.amount)}`;

        } else {

            dateElement.textContent =
                calculatePayment(student).remainingBalance === 0
                    ? "Completed"
                    : "Not scheduled";

            amountElement.textContent =
                "No upcoming payment";

        }

    }


    // ==========================================
    // 8. GENERATE NOTIFICATIONS
    // ==========================================

    function generateNotifications(student) {

        const notifications = [];

        const receipts = getReceipts(student);
        const installments = getInstallments(student);


        // A. PENDING RECEIPTS
        receipts
            .filter(function (receipt) {
                return receipt.status.toLowerCase().includes("pending");
            })
            .forEach(function (receipt) {

                notifications.push({

                    icon: "◷",

                    title: "Payment receipt is pending review",

                    description:
                        `${receipt.installment} submitted on ${formatDate(receipt.submittedDate)}. Treasury will review your receipt.`,

                    status: "Pending",

                    type: "pending"

                });

            });


        // B. REJECTED RECEIPTS
        receipts
            .filter(function (receipt) {
                return receipt.status.toLowerCase() === "rejected";
            })
            .forEach(function (receipt) {

                notifications.push({

                    icon: "⚠",

                    title: "Your payment receipt was rejected",

                    description:
                        receipt.rejectionReason ||
                        "Please contact Treasury for more information.",

                    status: "Rejected",

                    type: "rejected"

                });

            });


        // C. UPCOMING INSTALLMENTS
        installments
            .filter(function (item) {
                return item.status.toLowerCase() === "upcoming";
            })
            .forEach(function (item) {

                notifications.push({

                    icon: "▣",

                    title: `${item.name} is upcoming`,

                    description:
                        `${formatCurrency(item.amount)} due on ${formatDate(item.dueDate)}.`,

                    status: "Upcoming",

                    type: "upcoming"

                });

            });


        // D. FULL PAYMENT
        const payment = calculatePayment(student);

        if (
            payment.remainingBalance === 0 &&
            payment.pendingPayments === 0
        ) {

            notifications.push({

                icon: "✓",

                title: "Tuition fully paid",

                description:
                    "Your tuition has been fully settled. There are no outstanding payments.",

                status: "Completed",

                type: "approved"

            });

        }


        // E. DISPLAY NOTIFICATIONS
        const container =
            document.getElementById("notificationList");

        if (notifications.length === 0) {

            container.innerHTML = `
                <div class="empty-notification">
                    You're all caught up! No new notifications.
                </div>
            `;

            return;
        }


        container.innerHTML = notifications.map(function (item) {

            return `
                <div class="notification-item">

                    <div class="notification-content">

                        <div class="notification-icon">
                            ${item.icon}
                        </div>

                        <div>
                            <h4>${item.title}</h4>
                            <p>${item.description}</p>
                        </div>

                    </div>

                    <span class="status-badge status-${item.type}">
                        ${item.status}
                    </span>

                </div>
            `;

        }).join("");

    }


    // ==========================================
    // 9. GENERATE INSTALLMENT SCHEDULE
    // ==========================================

    function generateInstallmentSchedule(student) {

        const table =
            document.getElementById("installmentTable");

        const title =
            document.getElementById("scheduleTitle");

        const total =
            document.getElementById("scheduleTotal");

        const installments = getInstallments(student);

        title.textContent =
            (student.paymentPlan === "Full Tuition" ||
             student.paymentType === "Full Payment")
                ? "Tuition Payment Record"
                : "Installment Schedule";

        total.textContent =
            `Total: ${formatCurrency(student.tuition)}`;


        if (installments.length === 0) {

            table.innerHTML = `
                <tr>
                    <td colspan="4">
                        No payment schedule available.
                    </td>
                </tr>
            `;

            return;
        }


        table.innerHTML = installments.map(function (item) {

            const statusClass =
                item.status.toLowerCase().replace(/\s+/g, "-");

            return `
                <tr>

                    <td>${item.name}</td>

                    <td>${formatDate(item.dueDate)}</td>

                    <td>${formatCurrency(item.amount)}</td>

                    <td>
                        <span class="status-badge status-${statusClass}">
                            ${item.status}
                        </span>
                    </td>

                </tr>
            `;

        }).join("");

    }


    // ==========================================
    // 10. LOAD THE DASHBOARD
    // ==========================================

    function loadDashboard(student) {

        updateStudentInformation(student);

        updateTuitionSummary(student);

        updateNextDueDate(student);

        generateNotifications(student);

        generateInstallmentSchedule(student);

    }


    // ==========================================
    // 11. MARK NOTIFICATIONS AS READ
    // ==========================================

    const markAllReadButton =
        document.getElementById("markAllRead");

    markAllReadButton.addEventListener("click", function () {

        document.getElementById("notificationList").innerHTML = `
            <div class="empty-notification">
                All notifications have been marked as read.
            </div>
        `;

    });


    // ==========================================
    // 12. NAVIGATION PLACEHOLDERS
    // ==========================================

    document.querySelectorAll(".nav-link, .primary-button")
        .forEach(function (button) {

            button.addEventListener("click", function (event) {

                const page = this.dataset.page ||
                    this.getAttribute("href")?.replace("#", "");

                if (!page) {
                    return;
                }

                if (this.tagName === "A") {
                    event.preventDefault();
                }

                document.querySelectorAll(".nav-link")
                    .forEach(function (link) {
                        link.classList.remove("active");
                    });

                const activeLink = document.querySelector(
                    `.nav-link[href="#${page}"]`
                );

                if (activeLink) {
                    activeLink.classList.add("active");
                }

                // Connect these pages later.
                if (page !== "dashboard") {
                    alert(`${page} page will be connected later.`);
                }

            });

        });


    // ==========================================
    // 13. LOGOUT
    // ==========================================

    document.getElementById("logoutButton")
        .addEventListener("click", function () {

            // Remove both possible login sessions.
            sessionStorage.removeItem("currentUser");
            localStorage.removeItem("currentUser");

            // Return to login page.
            window.location.replace("../index.html");

        });


    // ==========================================
    // 14. INITIALIZE DASHBOARD
    // ==========================================

    loadDashboard(currentStudent);

});
