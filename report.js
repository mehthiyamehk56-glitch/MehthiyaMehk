const printButton = document.getElementById("printReport");

if (printButton) {
    const target = readColdBoxData("coldboxTarget", null);
    const results = readColdBoxData("coldboxResults", null);

    document.getElementById("reportTarget").textContent =
        target ? target.name : "Not supplied";

    document.getElementById("reportUrl").textContent =
        target ? target.url : "Not supplied";

    document.getElementById("reportAssessor").textContent =
        target && target.assessor
            ? target.assessor
            : "Not supplied";

    document.getElementById("reportDate").textContent =
        results
            ? new Date(results.date).toLocaleString()
            : "Not available";

    if (results) {
        document.getElementById("reportChecks").textContent =
            results.checks.length;

        document.getElementById("reportPassed").textContent =
            results.checks.filter(
                item => item.status === "Observed"
            ).length;

        document.getElementById("reportMissing").textContent =
            results.findings.length;

        const container = document.getElementById("reportFindings");
        container.innerHTML = "";

        if (results.findings.length === 0) {
            const message = document.createElement("p");
            message.className = "empty-state";
            message.textContent =
                "No missing controls were observed in the supplied evidence.";
            container.appendChild(message);
        } else {
            results.findings.forEach(item => {
                const card = document.createElement("article");
                card.className = "result-card";

                const heading = document.createElement("h3");
                heading.textContent = item.name;

                const priority = document.createElement("p");
                priority.textContent =
                    "Priority: " + item.severity;

                const recommendation = document.createElement("p");
                recommendation.textContent =
                    "Recommendation: " + item.recommendation;

                card.append(heading, priority, recommendation);
                container.appendChild(card);
            });
        }
    }
}

if (printButton) {
    printButton.addEventListener("click", function () {
        window.print();
    });
}