const runButton = document.getElementById("runAssessment");

if (runButton) {
    const target = readColdBoxData("coldboxTarget", null);

    const targetSummary = document.getElementById("targetSummary");

    if (target) {
        targetSummary.textContent =
            "Selected lab: " + target.name + " | " + target.url;
    }

    const headerChecks = [
        {
            name: "Content-Security-Policy",
            description: "Helps control which sources can provide content.",
            severity: "Medium",
            recommendation:
                "Review the application and configure an appropriate Content-Security-Policy."
        },
        {
            name: "Strict-Transport-Security",
            description: "Instructs browsers to use HTTPS for future connections.",
            severity: "Medium",
            recommendation:
                "For an HTTPS website, review whether an appropriate HSTS policy should be enabled."
        },
        {
            name: "X-Content-Type-Options",
            description: "Helps prevent MIME type sniffing.",
            severity: "Low",
            recommendation:
                "Consider setting X-Content-Type-Options to nosniff."
        },
        {
            name: "X-Frame-Options",
            description: "Provides a browser control against framing.",
            severity: "Medium",
            recommendation:
                "Review an appropriate framing policy, such as DENY or SAMEORIGIN, or use CSP frame-ancestors."
        },
        {
            name: "Referrer-Policy",
            description: "Controls how much referrer information is shared.",
            severity: "Low",
            recommendation:
                "Review and configure a Referrer-Policy suitable for the application."
        }
    ];

    function analyseHeaders(text) {
        const lines = text.split(/\r?\n/);

        return headerChecks.map(check => {
            const foundLine = lines.find(line => {
                const separator = line.indexOf(":");

                if (separator === -1) {
                    return false;
                }

                const headerName = line
                    .slice(0, separator)
                    .trim()
                    .toLowerCase();

                return headerName === check.name.toLowerCase();
            });

            const value = foundLine
                ? foundLine.slice(foundLine.indexOf(":") + 1).trim()
                : "";

            const present = Boolean(value);

            return {
                name: check.name,
                description: check.description,
                severity: check.severity,
                recommendation: check.recommendation,
                status: present ? "Observed" : "Not observed",
                value: present ? value : "No value supplied"
            };
        });
    }

    function displayResults(checks) {
        const container = document.getElementById("assessmentResults");
        container.innerHTML = "";

        checks.forEach(check => {
            const card = document.createElement("article");
            card.className = "result-card";

            const heading = document.createElement("h3");
            heading.textContent = check.name;

            const status = document.createElement("p");
            status.textContent = "Status: " + check.status;

            const description = document.createElement("p");
            description.textContent = check.description;

            const value = document.createElement("p");
            value.textContent = "Evidence: " + check.value;

            const recommendation = document.createElement("p");
            recommendation.textContent =
                "Recommendation: " + check.recommendation;

            card.append(
                heading,
                status,
                description,
                value,
                recommendation
            );

            container.appendChild(card);
        });
    }

    runButton.addEventListener("click", function () {
        const evidence = document
            .getElementById("headerEvidence")
            .value.trim();

        const message = document.getElementById("assessmentMessage");

        if (!target) {
            message.textContent =
                "Please save your authorised lab target first.";
            return;
        }

        if (!evidence) {
            message.textContent =
                "Please paste HTTP response-header evidence first.";
            return;
        }

        const checks = analyseHeaders(evidence);
        const findings = checks.filter(
            check => check.status === "Not observed"
        );

        const results = {
            target: target,
            date: new Date().toISOString(),
            checks: checks,
            findings: findings
        };

        saveColdBoxData("coldboxResults", results);

        displayResults(checks);

        document.getElementById("checksCount").textContent =
            checks.length;

        document.getElementById("passedCount").textContent =
            checks.length - findings.length;

        document.getElementById("missingCount").textContent =
            findings.length;

        message.textContent =
            "Evidence analysis completed. Results have been saved in this browser.";
    });

    // Example evidence for testing the project interface.
    document.getElementById("loadExample").addEventListener("click", function () {
        document.getElementById("headerEvidence").value =
`HTTP/1.1 200 OK
Content-Security-Policy: default-src 'self'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin`;

        document.getElementById("assessmentMessage").textContent =
            "Example evidence loaded. This is sample data, not a real scan.";
    });

    // Show previous saved results when reopening this page.
    const previous = readColdBoxData("coldboxResults", null);

    if (previous) {
        displayResults(previous.checks);

        document.getElementById("checksCount").textContent =
            previous.checks.length;

        document.getElementById("passedCount").textContent =
            previous.checks.filter(item => item.status === "Observed").length;

        document.getElementById("missingCount").textContent =
            previous.findings.length;
    }
}