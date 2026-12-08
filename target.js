const targetForm = document.getElementById("targetForm");

if (targetForm) {
    const savedTarget = readColdBoxData("coldboxTarget", null);

    if (savedTarget) {
        document.getElementById("targetName").value = savedTarget.name;
        document.getElementById("targetUrl").value = savedTarget.url;
        document.getElementById("assessorName").value =
            savedTarget.assessor || "";
    }

    targetForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("targetName").value.trim();
        const url = document.getElementById("targetUrl").value.trim();
        const assessor = document.getElementById("assessorName").value.trim();
        const authorised = document.getElementById("authorised").checked;
        const message = document.getElementById("targetMessage");

        if (!name || !url || !authorised) {
            message.textContent =
                "Enter the required details and confirm authorisation.";
            return;
        }

        let parsedUrl;

        try {
            parsedUrl = new URL(url);
        } catch (error) {
            message.textContent = "Please enter a valid URL.";
            return;
        }

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            message.textContent = "Only HTTP and HTTPS URLs are accepted.";
            return;
        }

        const target = {
            name: name,
            url: parsedUrl.href,
            assessor: assessor,
            savedAt: new Date().toISOString()
        };

        saveColdBoxData("coldboxTarget", target);

        message.textContent =
            "Target information saved successfully in this browser.";
    });
}