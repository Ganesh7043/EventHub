/* ========== Event Data ========== */
var events = [
    {
        id: 1,
        name: "Python Programming Workshop",
        category: "Technical Workshop",
        date: "2026-12-05",
        venue: "Computer Lab 101",
        description: "A hands-on workshop covering Python fundamentals, data structures, and real-world projects. Ideal for beginners and intermediate learners.",
        fee: 200,
        image: "images/workshop.svg"
    },
    {
        id: 2,
        name: "AI & Machine Learning Seminar",
        category: "Seminar",
        date: "2026-12-12",
        venue: "Main Auditorium",
        description: "An insightful seminar on the latest trends in artificial intelligence and machine learning, featuring guest speakers from the industry.",
        fee: 100,
        image: "images/seminar.svg"
    },
    {
        id: 3,
        name: "CodeFest 2026",
        category: "Coding Competition",
        date: "2026-12-18",
        venue: "Innovation Hub",
        description: "A 24-hour coding competition where teams solve challenging problems and build creative solutions. Prizes worth $5,000 up for grabs!",
        fee: 50,
        image: "images/competition.svg"
    },
    {
        id: 4,
        name: "Annual Cultural Fest",
        category: "Cultural Event",
        date: "2026-12-22",
        venue: "Campus Grounds",
        description: "A grand celebration of art, music, dance, and drama bringing together students from all departments. Participate and enjoy!",
        fee: 0,
        image: "images/banner.svg"
    },
    {
        id: 5,
        name: "Career Development Session",
        category: "Career Development",
        date: "2026-12-28",
        venue: "Career Center Room A",
        description: "A dedicated session on resume building, interview skills, and career planning. One-on-one mentoring available.",
        fee: 50,
        image: "images/seminar.svg"
    },
    {
        id: 6,
        name: "Web Development Bootcamp",
        category: "Technical Workshop",
        date: "2027-01-08",
        venue: "Computer Lab 102",
        description: "An intensive bootcamp covering HTML, CSS, JavaScript, and modern frameworks. Build a complete web application by the end.",
        fee: 300,
        image: "images/workshop.svg"
    },
    {
        id: 7,
        name: "Startup Pitch Competition",
        category: "Coding Competition",
        date: "2027-01-15",
        venue: "Business School Hall",
        description: "Present your startup idea to a panel of investors and entrepreneurs. The best pitch wins seed funding and mentorship.",
        fee: 100,
        image: "images/competition.svg"
    },
    {
        id: 8,
        name: "Leadership Workshop",
        category: "Career Development",
        date: "2027-01-20",
        venue: "Conference Room B",
        description: "A workshop on developing leadership skills, team management, and effective communication for student leaders.",
        fee: 150,
        image: "images/seminar.svg"
    }
];

/* ========== Utility: format date ========== */
function formatDate(dateString) {
    var date = new Date(dateString + "T00:00:00");
    var options = { year: "numeric", month: "long", day: "numeric" };
    return date.toLocaleDateString("en-US", options);
}
