/* ========== Shared App Logic ========== */

/* ---------- Event card rendering ---------- */
function renderEventCard(event) {
    var feeLabel = event.fee === 0 ? "Free" : "$" + event.fee;
    var feeClass = event.fee === 0 ? "fee-free" : "fee-paid";
    var imageSrc = event.image || "images/banner.svg";

    var card = document.createElement("div");
    card.className = "event-card";
    card.innerHTML =
        "<div class='event-image'>" +
            "<img src='" + imageSrc + "' alt='" + event.name + "' />" +
        "</div>" +
        "<div class='event-details'>" +
            "<span class='event-category'>" + event.category + "</span>" +
            "<h3>" + event.name + "</h3>" +
            "<p><strong>Date:</strong> " + formatDate(event.date) + "</p>" +
            "<p><strong>Venue:</strong> " + event.venue + "</p>" +
            "<p>" + event.description + "</p>" +
            "<p class='fee-" + feeClass + "'><strong>Fee:</strong> " + feeLabel + "</p>" +
            "<div class='event-actions'>" +
                "<button class='btn btn-sm' data-action='view' data-id='" + event.id + "'>View Details</button>" +
                "<button class='btn btn-sm btn-primary' data-action='register' data-id='" + event.id + "'>Register Now</button>" +
            "</div>" +
        "</div>";
    return card;
}

/* ---------- Render event grid (all events) ---------- */
function renderAllEvents() {
    var grid = document.getElementById("events-grid");
    var preview = document.getElementById("preview-events");

    if (grid) {
        grid.innerHTML = "";
        for (var i = 0; i < events.length; i++) {
            grid.appendChild(renderEventCard(events[i]));
        }
    }

    if (preview) {
        preview.innerHTML = "";
        for (var k = 0; k < events.length; k++) {
            preview.appendChild(renderEventCard(events[k]));
        }
    }
}

/* ---------- Search & Filter ---------- */
function filterEvents() {
    var searchInput = document.getElementById("search-input");
    var categoryFilter = document.getElementById("category-filter");
    var grid = document.getElementById("events-grid");
    var noEvents = document.getElementById("no-events");

    if (!grid) return;

    var keyword = (searchInput ? searchInput.value.trim().toLowerCase() : "").toLowerCase();
    var category = (categoryFilter ? categoryFilter.value : "all");

    grid.innerHTML = "";
    var matchCount = 0;

    for (var i = 0; i < events.length; i++) {
        var event = events[i];
        var nameMatch = event.name.toLowerCase().indexOf(keyword) !== -1;
        var catMatch = (category === "all") || (event.category === category);

        if (nameMatch && catMatch) {
            grid.appendChild(renderEventCard(event));
            matchCount++;
        }
    }

    if (matchCount === 0) {
        if (noEvents) noEvents.style.display = "block";
    } else {
        if (noEvents) noEvents.style.display = "none";
    }
}

/* ---------- Event card click delegation ---------- */
function setupEventDelegation() {
    var grid = document.getElementById("events-grid");
    var preview = document.getElementById("preview-events");

    function handleCardAction(e) {
        var target = e.target;
        if (!target) return;

        if (target.hasAttribute && target.hasAttribute("data-action")) {
            var action = target.getAttribute("data-action");
            var id = parseInt(target.getAttribute("data-id"));

            if (action === "view") {
                viewEventDetails(id);
            } else if (action === "register") {
                window.location.href = "registrations.html";
            }
        }
    }

    if (grid) {
        grid.addEventListener("click", handleCardAction);
    }

    if (preview) {
        preview.addEventListener("click", handleCardAction);
    }
}

/* ---------- View event details (modal-like) ---------- */
function viewEventDetails(eventId) {
    for (var i = 0; i < events.length; i++) {
        if (events[i].id === eventId) {
            var event = events[i];
            var detailSection = document.getElementById("registration-detail");
            if (!detailSection) return;

            document.getElementById("detail-title").textContent = event.name;

            var content = document.getElementById("detail-content");
            var feeLabel = event.fee === 0 ? "Free" : "$" + event.fee;
            var imageSrc = event.image || "images/banner.svg";

            content.innerHTML =
                "<div class='detail-card'>" +
                "<div class='detail-image'>" +
                    "<img src='" + imageSrc + "' alt='" + event.name + "' />" +
                "</div>" +
                "<p><strong>Category:</strong> " + event.category + "</p>" +
                "<p><strong>Date:</strong> " + formatDate(event.date) + "</p>" +
                "<p><strong>Venue:</strong> " + event.venue + "</p>" +
                "<p><strong>Fee:</strong> " + feeLabel + "</p>" +
                "<p><strong>Description:</strong> " + event.description + "</p>" +
                "</div>";

            detailSection.style.display = "block";
            break;
        }
    }
}

/* ---------- Init global listeners ---------- */
function initApp() {
    setupEventDelegation();

    var searchInput = document.getElementById("search-input");
    var categoryFilter = document.getElementById("category-filter");

    if (searchInput) {
        searchInput.addEventListener("input", filterEvents);
        searchInput.addEventListener("keyup", filterEvents);
    }

    if (categoryFilter) {
        categoryFilter.addEventListener("change", filterEvents);
    }

    if (document.getElementById("close-detail")) {
        document.getElementById("close-detail").addEventListener("click", hideRegistrationDetail);
    }
}

/* ---------- Initialisation on DOM ready ---------- */
function onReady(callback) {
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", callback);
    } else {
        callback();
    }
}

onReady(function () {
    renderAllEvents();
    initApp();
    updateDashboard();

    if (document.getElementById("registration-form")) {
        initRegistrationPage();
    }

    if (document.getElementById("dashboard-counts")) {
        updateDashboard();
    }
});
