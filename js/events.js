var events = [
    {
        id: 1,
        name: "Python Programming Workshop",
        category: "Technical Workshop",
        date: "2026-12-05",
        venue: "Computer Lab 101",
        description: "A hands-on workshop covering Python fundamentals, data structures, and real-world projects. Ideal for beginners and intermediate learners.",
        fee: 200,
        image: "images/workshop.jpg"
    },
    {
        id: 2,
        name: "AI & Machine Learning Seminar",
        category: "Seminar",
        date: "2026-12-12",
        venue: "Main Auditorium",
        description: "An insightful seminar on the latest trends in artificial intelligence and machine learning, featuring guest speakers from the industry.",
        fee: 100,
        image: "images/seminar.jpg"
    },
    {
        id: 3,
        name: "CodeFest 2026",
        category: "Coding Competition",
        date: "2026-12-18",
        venue: "Innovation Hub",
        description: "A 24-hour coding competition where teams solve challenging problems and build creative solutions. Prizes worth $5,000 up for grabs!",
        fee: 50,
        image: "images/competition.jpg"
    },
    {
        id: 4,
        name: "Annual Cultural Fest",
        category: "Cultural Event",
        date: "2026-12-22",
        venue: "Campus Grounds",
        description: "A grand celebration of art, music, dance, and drama bringing together students from all departments. Participate and enjoy!",
        fee: 0,
        image: "images/cultural-fest.jpg"
    },
    {
        id: 5,
        name: "Career Development Session",
        category: "Career Development",
        date: "2026-12-28",
        venue: "Career Center Room A",
        description: "A dedicated session on resume building, interview skills, and career planning. One-on-one mentoring available.",
        fee: 50,
        image: "images/career-session.jpg"
    },
    {
        id: 6,
        name: "Web Development Bootcamp",
        category: "Technical Workshop",
        date: "2027-01-08",
        venue: "Computer Lab 102",
        description: "An intensive bootcamp covering HTML, CSS, JavaScript, and modern frameworks. Build a complete web application by the end.",
        fee: 300,
        image: "images/workshop.jpg"
    },
    {
        id: 7,
        name: "Startup Pitch Competition",
        category: "Coding Competition",
        date: "2027-01-15",
        venue: "Business School Hall",
        description: "Present your startup idea to a panel of investors and entrepreneurs. The best pitch wins seed funding and mentorship.",
        fee: 100,
        image: "images/startup-pitch.jpg"
    },
    {
        id: 8,
        name: "Leadership Workshop",
        category: "Career Development",
        date: "2027-01-20",
        venue: "Conference Room B",
        description: "A workshop on developing leadership skills, team management, and effective communication for student leaders.",
        fee: 150,
        image: "images/leadership-workshop.jpg"
    }
];

function formatDate(dateString) {
    var date = new Date(dateString + "T00:00:00");
    var options = { year: "numeric", month: "long", day: "numeric" };
    return date.toLocaleDateString("en-US", options);
}

function renderEventCard(event) {
    var feeLabel = event.fee === 0 ? "Free" : "$" + event.fee;
    var feeClass = event.fee === 0 ? "fee-free" : "fee-paid";
    var imageSrc = event.image || "images/banner.jpg";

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

function viewEventDetails(eventId) {
    for (var i = 0; i < events.length; i++) {
        if (events[i].id === eventId) {
            var event = events[i];
            var detailSection = document.getElementById("registration-detail");
            if (!detailSection) return;

            document.getElementById("detail-title").textContent = event.name;

            var content = document.getElementById("detail-content");
            var feeLabel = event.fee === 0 ? "Free" : "$" + event.fee;
            var imageSrc = event.image || "images/banner.jpg";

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
