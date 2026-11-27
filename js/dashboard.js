/* ========== Dashboard Functions ========== */
function updateDashboard() {
    var totalEvents = events.length;
    var totalRegistrations = registrations.length;

    var technicalCount = 0;
    for (var i = 0; i < events.length; i++) {
        if (events[i].category === "Technical Workshop" || events[i].category === "Coding Competition") {
            technicalCount++;
        }
    }

    var culturalCount = 0;
    for (var i = 0; i < events.length; i++) {
        if (events[i].category === "Cultural Event") {
            culturalCount++;
        }
    }

    var cancelledCount = 0;
    for (var j = 0; j < registrations.length; j++) {
        if (registrations[j].status === "Cancelled") {
            cancelledCount++;
        }
    }

    var dash = document.getElementById("dashboard-counts");
    if (dash) {
        dash.innerHTML =
            "<div class='stat-card'><strong>Total Events:</strong> " + totalEvents + "</div>" +
            "<div class='stat-card'><strong>Total Registrations:</strong> " + totalRegistrations + "</div>" +
            "<div class='stat-card'><strong>Technical Events:</strong> " + technicalCount + "</div>" +
            "<div class='stat-card'><strong>Cultural Events:</strong> " + culturalCount + "</div>" +
            "<div class='stat-card'><strong>Cancelled Registrations:</strong> " + cancelledCount + "</div>";
    }
}
