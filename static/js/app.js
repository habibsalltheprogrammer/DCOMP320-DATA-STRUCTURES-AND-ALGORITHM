
const shell = document.getElementById("appShell");
const collapseBtn = document.getElementById("collapseBtn");
const toast = document.getElementById("toast");

let toastTimer;

function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2600);
}

// APPLICATION ROUTES
const moduleRoutes = {
    "Tower of Hanoi": "/tower-of-hanoi",
    "Binary Tree Traversals": "/binary-tree",
    "Huffman Coding": "/huffman-coding",
    "Dijkstra's Algorithm": "/dijkstra",
    "Adjacency Matrices": "/adjacency-matrices",
    "Prim's Algorithm": "/prim",
    "Stack Data Structure": "/stack",
    "Documentation": "/documentation",
    "About": "/about",
    "Settings": "/settings"
};

// NAVIGATION FUNCTION
function openModule(moduleName) {
    const route = moduleRoutes[moduleName];

    if (route) {
        window.location.href = route;
    } else {
        showToast(`${moduleName} is not available yet.`);
    }
}

// SIDEBAR COLLAPSE
if (collapseBtn && shell) {
    collapseBtn.addEventListener("click", () => {
        shell.classList.toggle("sidebar-collapsed");

        const isCollapsed =
            shell.classList.contains("sidebar-collapsed");

        collapseBtn.setAttribute(
            "aria-label",
            isCollapsed ? "Expand sidebar" : "Collapse sidebar"
        );

        collapseBtn.title =
            isCollapsed ? "Expand sidebar" : "Collapse sidebar";
    });
}

// SIDEBAR NAVIGATION
document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", () => {
        const page = item.dataset.page;

        if (moduleRoutes[page]) {
            openModule(page);
            return;
        }

        if (page === "Dashboard") {
            window.location.href = "/";
        }
    });
});

// DASHBOARD MODULE BUTTONS
document.querySelectorAll("[data-open]").forEach(button => {
    button.addEventListener("click", () => {
        openModule(button.dataset.open);
    });
});

// GET STARTED
const getStartedBtn = document.getElementById("getStartedBtn");

if (getStartedBtn) {
    getStartedBtn.addEventListener("click", () => {
        document.getElementById("modulesGrid")
            ?.scrollIntoView({ behavior: "smooth" });
    });
}

// EXPLORE ALL
const exploreAllBtn = document.getElementById("exploreAllBtn");

if (exploreAllBtn) {
    exploreAllBtn.addEventListener("click", () => {
        showToast("All seven learning modules are listed below.");

        document.getElementById("modulesGrid")
            ?.scrollIntoView({ behavior: "smooth" });
    });
}

// SEARCH
const search = document.getElementById("searchInput");

if (search) {
    search.addEventListener("input", () => {
        const query = search.value.trim().toLowerCase();
        let count = 0;

        document.querySelectorAll(".module-card").forEach(card => {
            const match = !query ||
                (card.dataset.search || "").includes(query) ||
                card.innerText.toLowerCase().includes(query);

            card.hidden = !match;

            if (match) count++;
        });

        if (query && count === 0) {
            showToast("No matching algorithm module found.");
        }
    });
}

// KEYBOARD SHORTCUTS
document.addEventListener("keydown", event => {
    if (
        event.key === "/" &&
        document.activeElement !== search &&
        search
    ) {
        event.preventDefault();
        search.focus();
    }

    if (event.key === "Escape" && search) {
        search.value = "";
        search.dispatchEvent(new Event("input"));
        search.blur();
    }
});

// BACKEND HEALTH CHECK
fetch("/api/health")
    .then(response => response.json())
    .then(data => {
        console.info("DSA backend connected:", data.status);
    })
    .catch(() => {
        showToast("Backend connection could not be verified.");
    });
