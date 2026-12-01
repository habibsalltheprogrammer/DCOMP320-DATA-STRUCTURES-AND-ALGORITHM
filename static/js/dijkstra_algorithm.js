
/* =========================================
   DIJKSTRA'S ALGORITHM
   DSA - DATA STACK AND ALGORITHM
   Based on the original Python implementation
========================================= */

// =========================================
// 1. ORIGINAL GRAPH DATA
// =========================================

// GRAPH 1
const graph1 = {
    A: { D: 4 },
    B: { D: 8, C: 2 },
    C: { B: 2, E: 5, J: 10 },
    D: { A: 4, B: 8, F: 6, G: 3, H: 9, K: 6 },
    E: { C: 5, H: 4, I: 9, J: 2 },
    F: { D: 6, G: 1, K: 7 },
    G: { D: 3, F: 1, K: 4 },
    H: { D: 9, K: 6, E: 4, I: 3 },
    I: { H: 3, E: 9, J: 7 },
    J: { C: 10, E: 2, I: 7, L: 1 },
    K: { D: 6, F: 7, G: 4, H: 6 },
    L: { J: 1 }
};

// GRAPH 2
const graph2 = {
    A: { B: 2, D: 15, I: 9 },
    B: { A: 2, C: 3, D: 5, E: 17 },
    C: { B: 3, E: 12, F: 18 },
    D: { A: 15, B: 5, E: 4, G: 6 },
    E: { B: 17, C: 12, D: 4, F: 13, G: 11, H: 7 },
    F: { C: 18, E: 13, H: 14 },
    G: { D: 6, E: 11, H: 19, I: 8, J: 1 },
    H: { E: 7, F: 14, G: 19, J: 16 },
    I: { A: 9, G: 8, J: 1 },
    J: { G: 1, H: 16, I: 1 }
};

// =========================================
// 2. GRAPH VISUALIZATION POSITIONS
// =========================================

const graphPositions = {
    graph1: {
        A: [70, 240],
        B: [210, 100],
        C: [350, 65],
        D: [210, 270],
        E: [490, 100],
        F: [350, 390],
        G: [350, 270],
        H: [490, 270],
        I: [620, 190],
        J: [650, 65],
        K: [490, 410],
        L: [750, 65]
    },

    graph2: {
        A: [80, 220],
        B: [220, 100],
        C: [370, 70],
        D: [220, 320],
        E: [400, 260],
        F: [570, 100],
        G: [570, 340],
        H: [730, 200],
        I: [80, 410],
        J: [730, 410]
    }
};

// =========================================
// 3. DOM ELEMENTS
// =========================================

const graphSelect = document.getElementById("graphSelect");
const startVertexSelect = document.getElementById("startVertex");
const destinationSelect = document.getElementById("destinationVertex");
const speedSelect = document.getElementById("dijkstraSpeed");

const startButton = document.getElementById("startDijkstraBtn");
const nextButton = document.getElementById("nextDijkstraBtn");
const resetButton = document.getElementById("resetDijkstraBtn");

const graphContainer = document.getElementById("dijkstraGraph");

const currentVertexDisplay = document.getElementById("currentVertex");
const visitedCountDisplay = document.getElementById("visitedCount");
const currentDistanceDisplay = document.getElementById("currentDistance");
const executionProgressDisplay = document.getElementById("executionProgress");

const progressBar = document.getElementById("dijkstraProgressBar");
const stepNumberDisplay = document.getElementById("stepNumber");
const stepTitleDisplay = document.getElementById("stepTitle");
const stepExplanationDisplay = document.getElementById("stepExplanation");

const distanceTableBody = document.getElementById("distanceTableBody");

const shortestPathDisplay = document.getElementById("shortestPath");
const shortestPathCostDisplay = document.getElementById("shortestPathCost");

// =========================================
// 4. APPLICATION STATE
// =========================================

let currentGraphName = "graph1";
let currentGraph = graph1;

let distances = {};
let previous = {};
let visited = new Set();

let executionSteps = [];
let currentStepIndex = 0;

let currentVertex = null;
let isRunning = false;
let isCompleted = false;
let timer = null;

const playbackSettings = {
    slow: 1800,
    normal: 1100,
    fast: 500
};

// =========================================
// 5. INITIALIZE GRAPH SELECTION
// =========================================

function getVertices() {
    return Object.keys(currentGraph);
}

function populateVertexSelectors() {
    const vertices = getVertices();

    startVertexSelect.innerHTML = "";
    destinationSelect.innerHTML = "";

    vertices.forEach(vertex => {
        const startOption = document.createElement("option");
        startOption.value = vertex;
        startOption.textContent = vertex;
        startVertexSelect.appendChild(startOption);

        const destinationOption = document.createElement("option");
        destinationOption.value = vertex;
        destinationOption.textContent = vertex;
        destinationSelect.appendChild(destinationOption);
    });

    startVertexSelect.value = "A";

    destinationSelect.value =
        currentGraphName === "graph1" ? "L" : "J";
}

// =========================================
// 6. BUILD SVG GRAPH
// =========================================

function renderGraph() {
    const positions = graphPositions[currentGraphName];
    const vertices = getVertices();

    let edgeHTML = "";
    let nodeHTML = "";

    const drawnEdges = new Set();

    // Draw each undirected edge only once.
    vertices.forEach(vertex => {
        Object.entries(currentGraph[vertex]).forEach(
            ([neighbour, weight]) => {

                const edgeKey = [vertex, neighbour]
                    .sort()
                    .join("-");

                if (drawnEdges.has(edgeKey)) return;

                drawnEdges.add(edgeKey);

                const [x1, y1] = positions[vertex];
                const [x2, y2] = positions[neighbour];

                const middleX = (x1 + x2) / 2;
                const middleY = (y1 + y2) / 2;

                edgeHTML += `
                    <g>
                        <line
                            id="edge-${edgeKey}"
                            class="graph-edge"
                            x1="${x1}"
                            y1="${y1}"
                            x2="${x2}"
                            y2="${y2}"
                        />

                        <rect
                            x="${middleX - 12}"
                            y="${middleY - 12}"
                            width="24"
                            height="24"
                            rx="6"
                            fill="white"
                        />

                        <text
                            class="edge-weight"
                            x="${middleX}"
                            y="${middleY}"
                        >${weight}</text>
                    </g>
                `;
            }
        );
    });

    // Draw graph vertices.
    vertices.forEach(vertex => {
        const [x, y] = positions[vertex];

        nodeHTML += `
            <g
                id="node-${vertex}"
                class="graph-node"
                transform="translate(${x}, ${y})"
            >
                <circle r="23"></circle>
                <text y="1">${vertex}</text>
            </g>
        `;
    });

    graphContainer.innerHTML = `
        <svg
            viewBox="0 0 820 490"
            role="img"
            aria-label="Weighted graph visualization"
            preserveAspectRatio="xMidYMid meet"
        >
            ${edgeHTML}
            ${nodeHTML}
        </svg>
    `;

    updateGraphAppearance();
}

// =========================================
// 7. ORIGINAL DIJKSTRA LOGIC
// =========================================

// This follows the same selection and relaxation
// approach used in the original Python program.

function buildExecutionSteps(start) {

    const vertices = getVertices();

    distances = {};
    previous = {};
    visited = new Set();

    executionSteps = [];

    vertices.forEach(vertex => {
        distances[vertex] = Infinity;
        previous[vertex] = null;
    });

    distances[start] = 0;

    const unvisited = new Set(vertices);

    executionSteps.push({
        type: "initial",
        title: "Algorithm Initialized",
        explanation:
            `Starting vertex ${start} has distance 0. ` +
            "All other vertices begin with infinite distance."
    });

    while (unvisited.size > 0) {

        // Select the unvisited vertex with the
        // smallest known distance.
        let selectedVertex = null;
        let smallestDistance = Infinity;

        for (const vertex of unvisited) {
            if (distances[vertex] < smallestDistance) {
                smallestDistance = distances[vertex];
                selectedVertex = vertex;
            }
        }

        // Stop when remaining vertices are unreachable.
        if (selectedVertex === null) {
            break;
        }

        // Mark the selected vertex as visited.
        unvisited.delete(selectedVertex);
        visited.add(selectedVertex);

        const changes = [];

        // Examine all neighbours.
        for (const [neighbour, weight] of Object.entries(
            currentGraph[selectedVertex]
        )) {

            if (visited.has(neighbour)) continue;

            const newDistance =
                distances[selectedVertex] + weight;

            // Update only if a shorter route is found.
            if (newDistance < distances[neighbour]) {

                const oldDistance = distances[neighbour];

                distances[neighbour] = newDistance;
                previous[neighbour] = selectedVertex;

                changes.push({
                    vertex: neighbour,
                    oldDistance,
                    newDistance,
                    weight
                });
            }
        }

        executionSteps.push({
            type: "visit",
            vertex: selectedVertex,
            distance: smallestDistance,
            changes: changes,
            distances: { ...distances },
            previous: { ...previous },
            visited: new Set(visited),
            title: `Visiting Vertex ${selectedVertex}`,
            explanation: createStepExplanation(
                selectedVertex,
                smallestDistance,
                changes
            )
        });
    }

    executionSteps.push({
        type: "complete",
        title: "Algorithm Completed",
        explanation:
            "All reachable vertices have been processed. " +
            "The shortest distances have now been calculated."
    });
}

// =========================================
// 8. CREATE STEP EXPLANATIONS
// =========================================

function createStepExplanation(vertex, distance, changes) {

    if (changes.length === 0) {
        return `Vertex ${vertex} has been visited with a distance of ` +
            `${distance}. No shorter distances were found among its ` +
            "unvisited neighbours.";
    }

    const updates = changes.map(change => {
        const oldValue = Number.isFinite(change.oldDistance)
            ? change.oldDistance
            : "∞";

        return `${change.vertex}: ${oldValue} → ${change.newDistance}`;
    });

    return `Vertex ${vertex} was visited with distance ${distance}. ` +
        `The algorithm updated these neighbouring distances: ` +
        updates.join("; ") + ".";
}

// =========================================
// 9. RECONSTRUCT SHORTEST PATH
// =========================================

function reconstructPath(destination) {

    const path = [];
    let current = destination;

    while (current !== null) {
        path.push(current);
        current = previous[current];
    }

    path.reverse();

    return path;
}

// =========================================
// 10. UPDATE GRAPH COLORS
// =========================================

function updateGraphAppearance() {

    const vertices = getVertices();

    vertices.forEach(vertex => {

        const node = document.getElementById(`node-${vertex}`);

        if (!node) return;

        node.classList.remove(
            "current",
            "visited",
            "path-node"
        );

        if (visited.has(vertex)) {
            node.classList.add("visited");
        }

        if (vertex === currentVertex) {
            node.classList.add("current");
        }
    });

    document.querySelectorAll(".graph-edge").forEach(edge => {
        edge.classList.remove(
            "shortest-edge",
            "active-edge"
        );
    });

    // Highlight the final shortest path to the
    // selected destination after execution.
    if (isCompleted) {

        const destination = destinationSelect.value;
        const path = reconstructPath(destination);

        if (Number.isFinite(distances[destination])) {

            path.forEach(vertex => {
                const node = document.getElementById(`node-${vertex}`);

                if (node) {
                    node.classList.add("path-node");
                }
            });

            for (let i = 0; i < path.length - 1; i++) {

                const edgeKey = [path[i], path[i + 1]]
                    .sort()
                    .join("-");

                const edge = document.getElementById(
                    `edge-${edgeKey}`
                );

                if (edge) {
                    edge.classList.add("shortest-edge");
                }
            }
        }
    }
}

// =========================================
// 11. UPDATE DISTANCE TABLE
// =========================================

function renderDistanceTable() {

    distanceTableBody.innerHTML = "";

    getVertices().forEach(vertex => {

        const distance = distances[vertex];

        const distanceText = Number.isFinite(distance)
            ? distance
            : "∞";

        const previousVertex = previous[vertex] ?? "—";

        const isVisited = visited.has(vertex);

        const status = isVisited
            ? "Visited"
            : "Unvisited";

        const statusClass = isVisited
            ? "status-visited"
            : "status-unvisited";

        const row = document.createElement("tr");

        row.innerHTML = `
            <td><strong>${vertex}</strong></td>
            <td>${distanceText}</td>
            <td>${previousVertex}</td>
            <td>
                <span class="vertex-status ${statusClass}">
                    ${status}
                </span>
            </td>
        `;

        distanceTableBody.appendChild(row);
    });
}

// =========================================
// 12. UPDATE STATISTICS
// =========================================

function updateStatistics() {

    const vertices = getVertices();

    const visitedCount = visited.size;

    const percentage = Math.round(
        (visitedCount / vertices.length) * 100
    );

    currentVertexDisplay.textContent =
        currentVertex ?? "—";

    visitedCountDisplay.textContent =
        `${visitedCount} / ${vertices.length}`;

    currentDistanceDisplay.textContent =
        currentVertex !== null &&
        Number.isFinite(distances[currentVertex])
            ? distances[currentVertex]
            : "—";

    executionProgressDisplay.textContent =
        `${percentage}%`;

    progressBar.style.width = `${percentage}%`;
}

// =========================================
// 13. UPDATE SHORTEST PATH RESULT
// =========================================

function updateShortestPath() {

    if (!isCompleted) {
        shortestPathDisplay.textContent = "—";
        shortestPathCostDisplay.textContent = "—";
        return;
    }

    const destination = destinationSelect.value;

    if (!Number.isFinite(distances[destination])) {
        shortestPathDisplay.textContent = "No reachable path";
        shortestPathCostDisplay.textContent = "∞";
        return;
    }

    const path = reconstructPath(destination);

    shortestPathDisplay.textContent = path.join(" → ");

    shortestPathCostDisplay.textContent =
        distances[destination];
}

// =========================================
// 14. DISPLAY CURRENT STEP
// =========================================

function displayCurrentStep() {

    const step = executionSteps[currentStepIndex];

    if (!step) return;

    if (step.type === "initial") {

        stepNumberDisplay.textContent = "Step 0";
        stepTitleDisplay.textContent = step.title;
        stepExplanationDisplay.textContent = step.explanation;

    } else if (step.type === "visit") {

        currentVertex = step.vertex;

        distances = { ...step.distances };
        previous = { ...step.previous };
        visited = new Set(step.visited);

        stepNumberDisplay.textContent =
            `Step ${currentStepIndex} of ${executionSteps.length - 1}`;

        stepTitleDisplay.textContent = step.title;
        stepExplanationDisplay.textContent = step.explanation;

    } else if (step.type === "complete") {

        isCompleted = true;

        stepNumberDisplay.textContent = "Completed";
        stepTitleDisplay.textContent = step.title;
        stepExplanationDisplay.textContent = step.explanation;
    }

    renderDistanceTable();
    updateStatistics();
    updateShortestPath();
    updateGraphAppearance();

    if (isCompleted) {
        stopPlayback();
    }
}

// =========================================
// 15. ADVANCE ONE STEP
// =========================================

function nextStep() {

    if (isCompleted) return;

    if (currentStepIndex >= executionSteps.length - 1) {
        return;
    }

    currentStepIndex++;

    displayCurrentStep();
}

// =========================================
// 16. AUTOMATIC PLAYBACK
// =========================================

function stopPlayback() {

    if (timer !== null) {
        clearTimeout(timer);
        timer = null;
    }

    isRunning = false;

    startButton.textContent = isCompleted
        ? "Algorithm Completed"
        : "Start Algorithm";
}

function scheduleNextStep() {

    if (!isRunning) return;

    timer = setTimeout(() => {

        if (!isRunning) return;

        nextStep();

        if (isRunning && !isCompleted) {
            scheduleNextStep();
        }

    }, playbackSettings[speedSelect.value]);
}

function togglePlayback() {

    if (isCompleted) return;

    if (isRunning) {
        stopPlayback();
        startButton.textContent = "Resume Algorithm";
        return;
    }

    isRunning = true;
    startButton.textContent = "Pause Algorithm";

    scheduleNextStep();
}

// =========================================
// 17. RESET ALGORITHM
// =========================================

function resetAlgorithm() {

    stopPlayback();

    currentVertex = null;
    currentStepIndex = 0;

    isCompleted = false;
    visited = new Set();

    const vertices = getVertices();

    distances = {};
    previous = {};

    vertices.forEach(vertex => {
        distances[vertex] = Infinity;
        previous[vertex] = null;
    });

    distances[startVertexSelect.value] = 0;

    buildExecutionSteps(startVertexSelect.value);

    isCompleted = false;
    currentVertex = null;
    visited = new Set();

    // Display the initial state.
    currentStepIndex = 0;

    stepNumberDisplay.textContent = "Step 0";
    stepTitleDisplay.textContent = "Ready to begin";

    stepExplanationDisplay.textContent =
        `Starting vertex ${startVertexSelect.value} has distance 0. ` +
        "All other vertices have infinite distance.";

    renderDistanceTable();
    updateStatistics();
    updateShortestPath();
    renderGraph();

    startButton.textContent = "Start Algorithm";
}

// =========================================
// 18. CHANGE GRAPH
// =========================================

function changeGraph() {

    stopPlayback();

    currentGraphName = graphSelect.value;

    currentGraph = currentGraphName === "graph1"
        ? graph1
        : graph2;

    populateVertexSelectors();
    resetAlgorithm();
}

// =========================================
// 19. EVENT LISTENERS
// =========================================

startButton.addEventListener("click", togglePlayback);

nextButton.addEventListener("click", () => {

    if (isRunning) {
        stopPlayback();
    }

    nextStep();
});

resetButton.addEventListener("click", resetAlgorithm);

graphSelect.addEventListener("change", changeGraph);

startVertexSelect.addEventListener("change", resetAlgorithm);

destinationSelect.addEventListener("change", () => {
    updateShortestPath();
    updateGraphAppearance();
});

speedSelect.addEventListener("change", () => {

    if (isRunning) {
        stopPlayback();
        startButton.textContent = "Resume Algorithm";
        togglePlayback();
    }
});

// =========================================
// 20. INITIAL APPLICATION SETUP
// =========================================

function initializeDijkstra() {

    populateVertexSelectors();

    resetAlgorithm();

    console.log("Dijkstra's Algorithm initialized.");
    console.log("Graph 1:", graph1);
    console.log("Graph 2:", graph2);
}

initializeDijkstra();
