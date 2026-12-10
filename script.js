
/* ==========================================
   EVERYTHING'S NOT O.K.
   BEYOND THE GAME
   Custom JavaScript
========================================== */


/* 1. INTERACTIVE PLAYER SAFETY TIMELINE */

const timelineContent = {

    early: {
        date: "EARLIER YEARS",

        title: "A CULTURE OF TOUGHNESS",

        description:
            "Professional hockey has historically emphasized toughness and playing through physical pain. Explore how attitudes toward head injuries, concussion recognition, and player health have changed.",

        source:
            "Source: Add verified historical NHL reporting and medical research."
    },

    "2010s": {
        date: "THE 2010s",

        title: "GROWING CONCUSSION AWARENESS",

        description:
            "Concussions and repetitive head impacts became an increasingly prominent subject in sports medicine and public discussions about athlete safety. Add specific verified NHL policy milestones.",

        source:
            "Source: Add NHL policy documents and medical research."
    },

    today: {
        date: "TODAY",

        title: "THE CONVERSATION CONTINUES",

        description:
            "Current discussions include concussion recognition, medical evaluation, return-to-play decisions, prevention, and long-term support for former professional athletes.",

        source:
            "Source: Add current NHL concussion protocols and expert reporting."
    }

};


// Get timeline elements

const timelineButtons =
    document.querySelectorAll(".timeline-tab");

const timelineDate =
    document.getElementById("timeline-date");

const timelineTitle =
    document.getElementById("timeline-title");

const timelineDescription =
    document.getElementById("timeline-description");

const timelineSource =
    document.getElementById("timeline-source");


// Add click functionality

timelineButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedYear = button.dataset.year;

        const content = timelineContent[selectedYear];

        if (!content) return;

        // Update timeline information

        timelineDate.textContent = content.date;

        timelineTitle.textContent = content.title;

        timelineDescription.textContent =
            content.description;

        timelineSource.textContent = content.source;


        // Update selected button

        timelineButtons.forEach(tab => {

            tab.classList.remove("active");

            tab.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");

    });

});



/* 2. SCROLL REVEAL ANIMATIONS */

const revealElements = document.querySelectorAll(
    ".content-section, .quote-section, .visualization-block"
);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if (
    !prefersReducedMotion &&
    "IntersectionObserver" in window
) {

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



/* 3. MOBILE NAVIGATION */

const navigationLinks = document.querySelectorAll(
    ".navbar-nav .nav-link"
);

const navigationMenu = document.getElementById("mainNav");


navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (
            window.innerWidth < 992 &&
            navigationMenu.classList.contains("show")
        ) {

            const menu = bootstrap.Collapse.getOrCreateInstance(
                navigationMenu
            );

            menu.hide();

        }

    });

});



/* 4. WEBSITE LOADED */

console.log(
    "Beyond the Game multimedia website loaded successfully."
);

