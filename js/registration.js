/* ========== Registrations Data ========== */
var registrations = [];

/* ========== Generate unique registration ID ========== */
function generateRegistrationId() {
    var timestamp = new Date().getTime();
    var random = Math.floor(Math.random() * 10000);
    return "REG-" + timestamp + "-" + random;
}

/* ========== Populate event dropdown ========== */
function populateEventDropdown() {
    var select = document.getElementById("selectedEvent");
    if (!select) return;

    select.innerHTML = '<option value="">-- Select Event --</option>';

    for (var i = 0; i < events.length; i++) {
        var opt = document.createElement("option");
        opt.value = events[i].id;
        opt.textContent = events[i].name + " (Fee: $" + events[i].fee + ")";
        select.appendChild(opt);
    }
}

/* ========== Validation helpers ========== */
function setError(fieldId, message) {
    var errorEl = document.getElementById(fieldId + "-error");
    if (errorEl) {
        errorEl.textContent = message;
    }
}

function clearError(fieldId) {
    var errorEl = document.getElementById(fieldId + "-error");
    if (errorEl) {
        errorEl.textContent = "";
    }
}

function clearAllErrors() {
    var fieldIds = [
        "fullName",
        "email",
        "mobile",
        "gender",
        "department",
        "yearOfStudy",
        "selectedEvent",
        "interests"
    ];
    for (var i = 0; i < fieldIds.length; i++) {
        clearError(fieldIds[i]);
    }
}

function validateFullName() {
    var name = document.getElementById("fullName").value.trim();
    if (name === "") {
        setError("fullName", "Full name is required.");
        return false;
    }
    if (name.length < 3) {
        setError("fullName", "Name must contain at least three characters.");
        return false;
    }
    clearError("fullName");
    return true;
}

function validateEmail() {
    var email = document.getElementById("email").value.trim();
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        setError("email", "Email address is required.");
        return false;
    }
    if (!emailPattern.test(email)) {
        setError("email", "Please enter a valid email address.");
        return false;
    }
    clearError("email");
    return true;
}

function validateMobile() {
    var mobile = document.getElementById("mobile").value.trim();
    if (mobile === "") {
        setError("mobile", "Mobile number is required.");
        return false;
    }
    var digits = mobile.replace(/\D/g, "");
    if (digits.length !== 10) {
        setError("mobile", "Mobile number must contain exactly 10 digits.");
        return false;
    }
    clearError("mobile");
    return true;
}

function validateGender() {
    var selected = document.querySelector('input[name="gender"]:checked');
    if (!selected) {
        setError("gender", "Please select your gender.");
        return false;
    }
    clearError("gender");
    return true;
}

function validateDepartment() {
    var dept = document.getElementById("department").value;
    if (dept === "") {
        setError("department", "Please select your department.");
        return false;
    }
    clearError("department");
    return true;
}

function validateYearOfStudy() {
    var year = document.getElementById("yearOfStudy").value;
    if (year === "") {
        setError("yearOfStudy", "Please select your year of study.");
        return false;
    }
    clearError("yearOfStudy");
    return true;
}

function validateSelectedEvent() {
    var eventId = document.getElementById("selectedEvent").value;
    if (eventId === "") {
        setError("selectedEvent", "Please select an event to register for.");
        return false;
    }
    clearError("selectedEvent");
    return true;
}

function validateInterests() {
    var checked = document.querySelectorAll('input[name="interests"]:checked');
    if (checked.length === 0) {
        setError("interests", "Please select at least one area of interest.");
        return false;
    }
    clearError("interests");
    return true;
}

/* ========== Show success message ========== */
function showSuccessMessage(regId, participantName) {
    var successMsg = document.getElementById("success-message");
    var successText = document.getElementById("success-text");
    var successDetails = document.getElementById("success-details");

    successText.textContent = "You have successfully registered for an event! Your registration ID is " + regId + ".";

    successDetails.innerHTML = "";
    var detailP = document.createElement("p");
    detailP.innerHTML = "<strong>Name:</strong> " + participantName;
    successDetails.appendChild(detailP);

    var detailEmail = document.createElement("p");
    detailEmail.innerHTML = "<strong>Email:</strong> " + document.getElementById("email").value.trim();
    successDetails.appendChild(detailEmail);

    successMsg.style.display = "block";
}

function hideSuccessMessage() {
    document.getElementById("success-message").style.display = "none";
}

/* ========== Show registration detail (event info) ========== */
function showRegistrationDetail(eventId) {
    for (var i = 0; i < events.length; i++) {
        if (events[i].id === parseInt(eventId)) {
            var event = events[i];

            var detailSection = document.getElementById("registration-detail");
            document.getElementById("detail-title").textContent = event.name;

            var content = document.getElementById("detail-content");
            content.innerHTML =
                "<div class='detail-card'>" +
                "<div class='detail-image'>" +
                    "<img src='" + (event.image || "images/banner.svg") + "' alt='" + event.name + "' />" +
                "</div>" +
                "<p><strong>Category:</strong> " + event.category + "</p>" +
                "<p><strong>Date:</strong> " + formatDate(event.date) + "</p>" +
                "<p><strong>Venue:</strong> " + event.venue + "</p>" +
                "<p><strong>Fee:</strong> $" + event.fee + "</p>" +
                "<p><strong>Description:</strong> " + event.description + "</p>" +
                "</div>";

            detailSection.style.display = "block";
            break;
        }
    }
}

function hideRegistrationDetail() {
    document.getElementById("registration-detail").style.display = "none";
}

/* ========== Render registrations table ========== */
function renderRegistrations() {
    var tbody = document.querySelector("#registrations-table tbody");
    var noReg = document.getElementById("no-registrations");
    var section = document.getElementById("my-registrations");

    if (registrations.length === 0) {
        tbody.innerHTML = "";
        noReg.style.display = "block";
        return;
    }

    noReg.style.display = "none";
    tbody.innerHTML = "";

    for (var i = 0; i < registrations.length; i++) {
        var reg = registrations[i];
        var statusClass = reg.status === "Cancelled" ? "status-cancelled" : "status-active";

        var tr = document.createElement("tr");
        tr.innerHTML =
            "<td>" + reg.regId + "</td>" +
            "<td>" + reg.name + "</td>" +
            "<td>" + reg.email + "</td>" +
            "<td>" + reg.eventName + "</td>" +
            "<td>" + formatDate(reg.date) + "</td>" +
            "<td class='" + statusClass + "'>" + reg.status + "</td>" +
            "<td>" +
                "<button class='btn btn-sm' onclick='viewRegistrationDetail(" + i + ")'>View</button> " +
                (reg.status !== "Cancelled" ? "<button class='btn btn-sm btn-danger' onclick='cancelRegistration(\"" + reg.regId + "\")'>Cancel</button>" : "") +
            "</td>";
        tbody.appendChild(tr);
    }
}

/* ========== View registration detail ========== */
function viewRegistrationDetail(index) {
    var reg = registrations[index];
    if (!reg) return;

    for (var i = 0; i < events.length; i++) {
        if (events[i].id === reg.eventId) {
            var event = events[i];

            var detailSection = document.getElementById("registration-detail");
            document.getElementById("detail-title").textContent = event.name + " - Registration Details";

            var content = document.getElementById("detail-content");
            content.innerHTML =
                "<div class='detail-card'>" +
                "<div class='detail-image'>" +
                    "<img src='" + (event.image || "images/banner.svg") + "' alt='" + event.name + "' />" +
                "</div>" +
                "<p><strong>Registration ID:</strong> " + reg.regId + "</p>" +
                "<p><strong>Name:</strong> " + reg.name + "</p>" +
                "<p><strong>Email:</strong> " + reg.email + "</p>" +
                "<p><strong>Mobile:</strong> " + reg.mobile + "</p>" +
                "<p><strong>Gender:</strong> " + reg.gender + "</p>" +
                "<p><strong>Department:</strong> " + reg.department + "</p>" +
                "<p><strong>Year of Study:</strong> " + reg.year + "</p>" +
                "<p><strong>Category:</strong> " + event.category + "</p>" +
                "<p><strong>Date:</strong> " + formatDate(event.date) + "</p>" +
                "<p><strong>Venue:</strong> " + event.venue + "</p>" +
                "<p><strong>Fee:</strong> $" + event.fee + "</p>" +
                "<p><strong>Interests:</strong> " + reg.interests.join(", ") + "</p>" +
                "<p><strong>Status:</strong> " + reg.status + "</p>" +
                (reg.comments ? "<p><strong>Comments:</strong> " + reg.comments + "</p>" : "") +
                "</div>";

            detailSection.style.display = "block";
            break;
        }
    }
}

/* ========== Cancel registration ========== */
function cancelRegistration(regId) {
    if (!confirm("Are you sure you want to cancel this registration?")) {
        return;
    }

    for (var i = 0; i < registrations.length; i++) {
        if (registrations[i].regId === regId) {
            registrations[i].status = "Cancelled";
            renderRegistrations();
            updateDashboard();
            break;
        }
    }
}

/* ========== Form submission handler ========== */
function handleFormSubmit(event) {
    event.preventDefault();
    clearAllErrors();

    var isValid = true;

    if (!validateFullName()) isValid = false;
    if (!validateEmail()) isValid = false;
    if (!validateMobile()) isValid = false;
    if (!validateGender()) isValid = false;
    if (!validateDepartment()) isValid = false;
    if (!validateYearOfStudy()) isValid = false;
    if (!validateSelectedEvent()) isValid = false;
    if (!validateInterests()) isValid = false;

    if (!isValid) return;

    var name = document.getElementById("fullName").value.trim();
    var email = document.getElementById("email").value.trim();
    var mobile = document.getElementById("mobile").value.trim();
    var gender = document.querySelector('input[name="gender"]:checked').value;
    var department = document.getElementById("department").value;
    var year = document.getElementById("yearOfStudy").value;
    var eventId = parseInt(document.getElementById("selectedEvent").value);
    var checkedInterests = document.querySelectorAll('input[name="interests"]:checked');
    var interests = [];
    for (var i = 0; i < checkedInterests.length; i++) {
        interests.push(checkedInterests[i].value);
    }
    var comments = document.getElementById("comments").value.trim();

    for (var j = 0; j < events.length; j++) {
        if (events[j].id === eventId) {
            var reg = {
                regId: generateRegistrationId(),
                name: name,
                email: email,
                mobile: mobile,
                gender: gender,
                department: department,
                year: year,
                eventId: eventId,
                eventName: events[j].name,
                date: new Date().toISOString().split("T")[0],
                interests: interests,
                comments: comments,
                status: "Active"
            };

            registrations.push(reg);
            break;
        }
    }

    showSuccessMessage(reg.regId, reg.name);
    document.getElementById("registration-form").reset();
    clearAllErrors();
    renderRegistrations();
    updateDashboard();
}

/* ========== Init registration page on load ========== */
function initRegistrationPage() {
    if (document.getElementById("registration-form")) {
        document.getElementById("registration-form").addEventListener("submit", handleFormSubmit);
    }

    if (document.getElementById("close-success")) {
        document.getElementById("close-success").addEventListener("click", hideSuccessMessage);
    }

    if (document.getElementById("close-detail")) {
        document.getElementById("close-detail").addEventListener("click", hideRegistrationDetail);
    }

    populateEventDropdown();
    renderRegistrations();
}
