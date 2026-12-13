const skills = [
    "HTML", "CSS", "JavaScript", "Python",
    "Java", "C++", "SQL", "React",
    "Node.js", "Flask", "Django",
    "Git", "GitHub", "AWS",
    "Machine Learning", "Data Science",
    "Communication", "Problem Solving",
    "Leadership", "API", "MongoDB"
];

const recommendedSkills = [
    "JavaScript", "React", "Node.js",
    "SQL", "Git", "GitHub", "API",
    "Problem Solving", "Communication",
    "Python", "AWS"
];

const resumeText = document.getElementById("resumeText");
const analyzeBtn = document.getElementById("analyzeBtn");
const results = document.getElementById("results");

let savedReports = JSON.parse(
    localStorage.getItem("careerReports") || "[]"
);

// Character counter
resumeText.addEventListener("input", () => {
    document.getElementById("charCount").textContent =
        resumeText.value.length + " characters";
});

// Find skills in resume
function findSkills(text) {
    const lowerText = text.toLowerCase();

    return skills.filter(skill =>
        new RegExp(
            "(^|[^a-z0-9+#.])" +
            skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").toLowerCase() +
            "([^a-z0-9+#.]|$)"
        ).test(lowerText)
    );
}

// Analyze resume
function analyzeResume() {
    const text = resumeText.value.trim();

    if (text.length < 30) {
        alert("Please enter at least 30 characters of resume text.");
        return;
    }

    const found = findSkills(text);

    const missing = recommendedSkills.filter(
        skill => !found.some(
            item => item.toLowerCase() === skill.toLowerCase()
        )
    );

    const score = Math.min(
        100,
        Math.round(
            (found.length / recommendedSkills.length) * 100
        )
    );

    const report = {
        score,
        found,
        missing,
        date: new Date().toLocaleDateString()
    };

    savedReports.unshift(report);

    // Keep latest 20 reports
    savedReports = savedReports.slice(0, 20);

    localStorage.setItem(
        "careerReports",
        JSON.stringify(savedReports)
    );

    displayResults(report);

    results.classList.remove("hidden");

    document.getElementById("skills").scrollIntoView({
        behavior: "smooth"
    });

    updateDashboard();
}

// Display report
function displayResults(report) {
    document.getElementById("scoreValue").textContent =
        report.score + "%";

    document.getElementById("scoreCircle").style.background =
        `conic-gradient(#9271ff ${report.score * 3.6}deg, #283047 0deg)`;

    let message = "Keep improving!";

    if (report.score >= 70) message = "Excellent progress!";
    else if (report.score >= 40) message = "Good start! Keep learning.";

    document.getElementById("scoreMessage").textContent = message;

    const foundContainer = document.getElementById("foundSkills");
    const missingContainer = document.getElementById("missingSkills");

    foundContainer.innerHTML = "";
    missingContainer.innerHTML = "";

    if (report.found.length === 0) {
        foundContainer.innerHTML =
            '<span class="empty-message">No matching skills detected.</span>';
    } else {
        report.found.forEach(skill => {
            const tag = document.createElement("span");
            tag.className = "skill-tag";
            tag.textContent = "✓ " + skill;
            foundContainer.appendChild(tag);
        });
    }

    report.missing.forEach(skill => {
        const tag = document.createElement("span");
        tag.className = "skill-tag missing";
        tag.textContent = "+ " + skill;
        missingContainer.appendChild(tag);
    });

    const recommendationContainer =
        document.getElementById("skillRecommendations");

    recommendationContainer.innerHTML = "";

    if (report.missing.length === 0) {
        recommendationContainer.innerHTML =
            '<p class="empty-message">Great! All recommended skills detected.</p>';
    } else {
        report.missing.forEach(skill => {
            const item = document.createElement("div");
            item.className = "recommendation-item";

            const icon = document.createElement("span");
            icon.textContent = "✦";

            item.append(icon, document.createTextNode(skill));
            recommendationContainer.appendChild(item);
        });
    }
}

// Update dashboard statistics
function updateDashboard() {
    document.getElementById("analysisStat").textContent =
        savedReports.length;

    if (savedReports.length === 0) return;

    const latest = savedReports[0];

    document.getElementById("readinessStat").textContent =
        latest.score + "%";

    document.getElementById("skillsStat").textContent =
        latest.found.length;

    document.getElementById("missingStat").textContent =
        latest.missing.length;
}

// Button click
analyzeBtn.addEventListener("click", analyzeResume);

// Restore previous report
function loadPreviousReport() {
    updateDashboard();

    if (savedReports.length > 0) {
        displayResults(savedReports[0]);
    }
}

// Start app
loadPreviousReport();

// Navigation active state
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".nav-link").forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});

// Icons
if (window.lucide) {
    lucide.createIcons();
}