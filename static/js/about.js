
// ========================================
// DSA ABOUT PAGE
// ========================================

document.addEventListener("DOMContentLoaded", () => {
    // Add a subtle entrance animation to the content sections
    const sections = document.querySelectorAll(
        ".about-container section"
    );

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries, observerInstance) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("section-visible");
                        observerInstance.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12
            }
        );

        sections.forEach((section) => {
            section.classList.add("section-hidden");
            observer.observe(section);
        });
    }
});
