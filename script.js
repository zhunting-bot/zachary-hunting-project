
// =====================================
// AFTER THE FINAL WHISTLE
// Custom JavaScript
// =====================================


// 1. INTERACTIVE CAREER TIMELINE

const timelineButtons = document.querySelectorAll(".timeline-filter");

const timelineItems = document.querySelectorAll(".timeline-item");

timelineButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active state from all buttons
        timelineButtons.forEach(btn => {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        // Activate selected button
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        const selectedYear = button.dataset.year;

        // Show or hide timeline events
        timelineItems.forEach(item => {

            const itemPeriod = item.dataset.period;

            if (
                selectedYear === "all" ||
                itemPeriod === selectedYear
            ) {
                item.hidden = false;
            } else {
                item.hidden = true;
            }

        });

    });

});


// 2. INTERACTIVE CONCUSSION SYMPTOM TABS

const symptomButtons = document.querySelectorAll(".symptom-tab");

const symptomPanels = document.querySelectorAll(".symptom-panel");

symptomButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Reset buttons
        symptomButtons.forEach(btn => {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        // Activate selected button
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        // Hide all information panels
        symptomPanels.forEach(panel => {
            panel.hidden = true;
            panel.classList.remove("active");
        });

        // Display selected panel
        const selectedPanel = document.getElementById(
            button.dataset.tab
        );

        if (selectedPanel) {
            selectedPanel.hidden = false;
            selectedPanel.classList.add("active");
        }

    });

});


// 3. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".timeline-item, .stat-card, .chart-container"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("revealed");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("revealed");
    });

}
