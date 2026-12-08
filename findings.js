const findingsContainer = document.getElementById("findingsList");

if (findingsContainer) {
    const results = readColdBoxData("coldboxResults", null);

    const filter = document.getElementById("severityFilter");

    function showFindings() {
        findingsContainer.innerHTML = "";

        const findings = results ? results.findings : [];

        const selected = filter.value === "all"
            ? findings
            : findings.filter(item => item.severity === filter.value);

        document.getElementById("highCount").textContent =
            findings.filter(item => item.severity === "High").length;

        document.getElementById("mediumCount").textContent =
            findings.filter(item => item.severity === "Medium").length;

        document.getElementById("lowCount").textContent =
            findings.filter(item => item.severity === "Low").length;

        if (selected.length === 0) {
            const empty = document.createElement("p");
            empty.className = "empty-state";
            empty.textContent = findings.length
                ? "No observations match this filter."
                : "No findings recorded. Run an assessment first.";

            findingsContainer.appendChild(empty);
            return;
        }

        selected.forEach(item => {
            const card = document.createElement("article");
            card.className = "result-card";

            const badge = document.createElement("span");
            badge.className = "severity " + item.severity;
            badge.textContent = item.severity + " priority";

            const heading = document.createElement("h3");
            heading.textContent = item.name;

            const description = document.createElement("p");
            description.textContent = item.description;

            const status = document.createElement("p");
            status.textContent = "Observation: " + item.status;

            const recommendation = document.createElement("p");
            recommendation.textContent =
                "Recommended action: " + item.recommendation;

            card.append(
                badge,
                heading,
                description,
                status,
                recommendation
            );

            findingsContainer.appendChild(card);
        });
    }

    filter.addEventListener("change", showFindings);

    showFindings();
}