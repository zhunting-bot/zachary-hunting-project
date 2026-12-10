
// =====================================
// EVERYTHING'S NOT O.K.
// Custom JavaScript
// =====================================

// 1. INTERACTIVE PLAYER SAFETY TIMELINE

const timelineContent = {

    early: {
        date: "EARLIER YEARS",
        title: "A CULTURE OF TOUGHNESS",
        description:
            "Professional hockey has historically emphasized toughness and playing through physical pain. Research how attitudes toward head injuries and concussion recognition have changed over time.",
        source:
            "Source: Add verified historical reporting and research."
    },

    "2010s": {
        date: "THE 2010s",
        title: "GROWING CONCUSSION AWARENESS",
        description:
            "Concussions and repetitive head impacts became an increasingly prominent subject in sports medicine and public discussions about athlete safety. Add specific verified NHL policy milestones here.",
        source:
            "Source: Add NHL policy documents and medical research."
    },

    today: {
        date: "TODAY",
        title: "THE CONVERSATION CONTINUES",
        description:
            "Current discussions include concussion recognition, medical evaluation, return-to-play decisions, prevention, and long-term support for former athletes.",
        source:
            "Source: Add current NHL protocols and expert reporting."
    }

};


// Select timeline buttons

const timelineButtons = document.querySelectorAll(".timeline-tab");

const timelineDate = document.getElementById("timeline-date");
const timelineTitle = document.getElementById("timeline-title");
const timelineDescription =
    document.getElementById("timeline-description");
const timelineSource = document.getElementById("timeline-source");


// Change timeline content when clicked

timelineButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedYear = button.dataset.year;

        const content = timelineContent[selectedYear];

        timelineDate.textContent = content.date;
        timelineTitle.textContent = content.title;
        timelineDescription.textContent = content.description;
        timelineSource.textContent = content.source;

        // Update active button

        timelineButtons.forEach(tab => {
            tab.classList.remove("active");
            tab.setAttribute("aria-selected", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-selected", "true");

    });

});


// 2. SCROLL-TRIGGERED REVEAL EFFECT

const revealElements = document.querySelectorAll(
    ".content-section, .quote-section, .visualization-block"
);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

}


// 3. NAVIGATION: CLOSE MOBILE MENU AFTER CLICK

const navigationLinks = document.querySelectorAll(
    ".navbar-nav .nav-link"
);

const navigationMenu = document.getElementById("mainNav");

navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (window.innerWidth < 992 &&
            navigationMenu.classList.contains("show")) {

            bootstrap.Collapse.getOrCreateInstance(
                navigationMenu
            ).hide();

        }

    });

});


// 4. CURRENT YEAR IN FOOTER (IF NEEDED)

console.log("Beyond the Game website loaded successfully.");
