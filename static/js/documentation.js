// ========================================
// DSA DOCUMENTATION PAGE
// Sidebar navigation and active section
// ========================================

document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll(".doc-section");
    const navLinks = document.querySelectorAll(".docs-sidebar a");

    // Smooth scrolling when a navigation link is clicked
    navLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");

            if (!targetId || !targetId.startsWith("#")) {
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                history.replaceState(null, "", targetId);

                navLinks.forEach((item) => {
                    item.classList.remove("active");
                });

                link.classList.add("active");
            }
        });
    });

    // Highlight the section currently visible on screen
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const currentId = `#${entry.target.id}`;

                        navLinks.forEach((link) => {
                            link.classList.toggle(
                                "active",
                                link.getAttribute("href") === currentId
                            );
                        });
                    }
                });
            },
            {
                rootMargin: "-20% 0px -65% 0px"
            }
        );

        sections.forEach((section) => {
            observer.observe(section);
        });
    }
});