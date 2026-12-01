
/* =========================================
   PRIM'S ALGORITHM - INTERACTIVE MODULE
   Matches src/prim_algorithm.py
========================================= */

// ORIGINAL WEIGHTED GRAPHS

const graph1 = {
    A: { D: 4 },
    B: { D: 8, C: 2 },
    C: { B: 2, E: 5, J: 10 },
    D: { A: 4, B: 8, F: 3, G: 6 },
    E: { C: 5, H: 2, J: 7 },
    F: { D: 3, G: 4 },
    G: { D: 6, F: 4, H: 3, K: 5 },
    H: { E: 2, G: 3, K: 2 },
    I: { J: 4, K: 6, L: 8 },
    J: { C: 10, E: 7, I: 4, L: 3 },
    K: { G: 5, H: 2, I: 6, L: 4 },
    L: { I: 8, J: 3, K: 4 }
};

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

// DOM ELEMENTS

const graphSelect = document.getElementById("primGraphSelect");
const startVertexSelect = document.getElementById("primStartVertex");
const speedSelect = document.getElementById("primSpeed");

const startButton = document.getElementById("startPrimBtn");
const nextButton = document.getElementById("nextPrimBtn");
const resetButton = document.getElementById("resetPrimBtn");

const graphContainer = document.getElementById("primGraph");
const queueBody = document.getElementById("primQueueBody");
const mstBody = document.getElementById("primMSTBody");

const visitedCount = document.getElementById("primVisitedCount");
const edgeCount = document.getElementById("primEdgeCount");
const totalWeightDisplay = document.getElementById("primTotalWeight");
const remainingCount = document.getElementById("primRemainingCount");

const stepNumber = document.getElementById("primStepNumber");
const progressText = document.getElementById("primProgressText");
const progressBar = document.getElementById("primProgressBar");
const stepTitle = document.getElementById("primStepTitle");
const stepExplanation = document.getElementById("primStepExplanation");

const finalEdges = document.getElementById("primFinalEdges");
const finalWeight = document.getElementById("primFinalWeight");
const finalStatus = document.getElementById("primFinalStatus");

// APPLICATION STATE

let currentGraph = graph1;
let vertices = [];
let positions = {};

let executionSteps = [];
let currentStep = 0;
let isPlaying = false;
let playbackTimer = null;

let visited = new Set();
let mstEdges = [];
let totalWeight = 0;
let priorityQueue = [];

const playbackSpeeds = {
    slow: 1800,
    normal: 1100,
    fast: 550
};

// GRAPH CONFIGURATION

function getSelectedGraph() {
    return graphSelect.value === "graph2" ? graph2 : graph1;
}

function createVertexPositions() {
    positions = {};

    const centerX = 450;
    const centerY = 230;
    const radiusX = 340;
    const radiusY = 160;

    vertices.forEach((vertex, index) => {
        const angle = -Math.PI / 2 +
            (2 * Math.PI * index) / vertices.length;

        positions[vertex] = {
            x: centerX + radiusX * Math.cos(angle),
            y: centerY + radiusY * Math.sin(angle)
        };
    });
}

function populateStartVertices() {
    const previousValue = startVertexSelect.value;

    startVertexSelect.innerHTML = "";

    vertices.forEach(vertex => {
        const option = document.createElement("option");
        option.value = vertex;
        option.textContent = vertex;
        startVertexSelect.appendChild(option);
    });

    if (vertices.includes(previousValue)) {
        startVertexSelect.value = previousValue;
    } else {
        startVertexSelect.value = "A";
    }
}

// PRIORITY QUEUE

function compareEdges(a, b) {
    return (
        a.weight - b.weight ||
        a.source.localeCompare(b.source) ||
        a.destination.localeCompare(b.destination)
    );
}

function sortPriorityQueue(queue) {
    return [...queue].sort(compareEdges);
}

// PRIM'S ALGORITHM EXECUTION

function buildExecutionSteps() {
    const startVertex = startVertexSelect.value;

    executionSteps = [];

    const visitedSet = new Set([startVertex]);
    const selectedEdges = [];
    const queue = [];
    let weightSum = 0;

    function addNeighbours(vertex) {
        Object.entries(currentGraph[vertex]).forEach(
            ([neighbour, weight]) => {
                if (!visitedSet.has(neighbour)) {
                    queue.push({
                        source: vertex,
                        destination: neighbour,
                        weight
                    });
                }
            }
        );

        queue.sort(compareEdges);
    }

    function saveStep(title, explanation, selectedEdge = null) {
        executionSteps.push({
            title,
            explanation,
            visited: [...visitedSet],
            edges: selectedEdges.map(edge => ({ ...edge })),
            totalWeight: weightSum,
            queue: queue.map(edge => ({ ...edge })),
            selectedEdge: selectedEdge
                ? { ...selectedEdge }
                : null
        });
    }

    saveStep(
        "Starting Vertex Selected",
        `The algorithm begins at vertex ${startVertex}. This vertex is marked as visited. Its connected edges are now added to the priority queue.`
    );

    addNeighbours(startVertex);

    saveStep(
        "Priority Queue Initialized",
        `All edges connected to ${startVertex} have been added to the priority queue. The smallest available edge will be considered first.`
    );

    while (queue.length > 0 && visitedSet.size < vertices.length) {
        const edge = queue.shift();

        if (visitedSet.has(edge.destination)) {
            saveStep(
                "Edge Skipped",
                `Edge ${edge.source} — ${edge.destination} with weight ${edge.weight} is skipped because vertex ${edge.destination} has already been visited. Selecting it would create a cycle.`
            );
            continue;
        }

        visitedSet.add(edge.destination);
        selectedEdges.push(edge);
        weightSum += edge.weight;

        saveStep(
            "Minimum Edge Selected",
            `The algorithm selects edge ${edge.source} — ${edge.destination} with weight ${edge.weight}. Vertex ${edge.destination} joins the Minimum Spanning Tree. The total MST weight is now ${weightSum}.`,
            edge
        );

        addNeighbours(edge.destination);

        saveStep(
            "Priority Queue Updated",
            `The edges connected to ${edge.destination} that lead to unvisited vertices have been added. The priority queue has been sorted by weight.`
        );
    }

    const completed = selectedEdges.length === vertices.length - 1;

    saveStep(
        completed ? "Minimum Spanning Tree Completed" : "Graph Disconnected",
        completed
            ? `All ${vertices.length} vertices have been connected using ${selectedEdges.length} edges. The minimum total weight is ${weightSum}.`
            : "The priority queue is empty, but not all vertices could be connected. A complete Minimum Spanning Tree was not found."
    );
}

// GRAPH RENDERING

function renderGraph(step = null) {
    const visitedVertices = step
        ? new Set(step.visited)
        : new Set();

    const selected = step ? step.edges : [];
    const selectedKeys = new Set(
        selected.map(edge =>
            `${edge.source}-${edge.destination}`
        )
    );

    const candidate = step?.selectedEdge;
    const candidateKey = candidate
        ? `${candidate.source}-${candidate.destination}`
        : null;

    let svg = `
        <svg viewBox="0 0 900 460"
             role="img"
             aria-label="Weighted graph for Prim's Algorithm">
    `;

    // DRAW GRAPH EDGES

    vertices.forEach(vertex => {
        Object.entries(currentGraph[vertex]).forEach(
            ([neighbour, weight]) => {

                if (vertex >= neighbour) return;

                const from = positions[vertex];
                const to = positions[neighbour];

                const key = `${vertex}-${neighbour}`;
                const reverseKey = `${neighbour}-${vertex}`;

                const isSelected =
                    selectedKeys.has(key) ||
                    selectedKeys.has(reverseKey);

                const isCandidate =
                    candidateKey === key ||
                    candidateKey === reverseKey;

                let edgeClass = "prim-edge";

                if (isSelected) edgeClass += " selected";
                if (isCandidate && !isSelected) {
                    edgeClass += " candidate";
                }

                const midX = (from.x + to.x) / 2;
                const midY = (from.y + to.y) / 2;

                svg += `
                    <line
                        class="${edgeClass}"
                        x1="${from.x}"
                        y1="${from.y}"
                        x2="${to.x}"
                        y2="${to.y}"
                    />

                    <rect
                        x="${midX - 12}"
                        y="${midY - 12}"
                        width="24"
                        height="22"
                        rx="5"
                        fill="white"
                        stroke="#dce2ec"
                    />

                    <text
                        class="prim-edge-label"
                        x="${midX}"
                        y="${midY + 4}"
                    >${weight}</text>
                `;
            }
        );
    });

    // DRAW GRAPH VERTICES

    vertices.forEach(vertex => {
        const point = positions[vertex];

        let nodeClass = "prim-node";

        if (visitedVertices.has(vertex)) {
            nodeClass += " visited";
        }

        if (vertex === startVertexSelect.value) {
            nodeClass += " start";
        }

        svg += `
            <circle
                class="${nodeClass}"
                cx="${point.x}"
                cy="${point.y}"
                r="19"
            />

            <text
                class="prim-node-label"
                x="${point.x}"
                y="${point.y}"
            >${vertex}</text>
        `;
    });

    svg += "</svg>";

    graphContainer.innerHTML = svg;
}

// QUEUE DISPLAY

function renderQueue(queue, selectedEdge = null) {
    if (!queue || queue.length === 0) {
        queueBody.innerHTML = `
            <p class="empty-message">
                No available edges in the priority queue.
            </p>
        `;
        return;
    }

    queueBody.innerHTML = queue.map((edge, index) => {
        const isSelected =
            selectedEdge &&
            edge.source === selectedEdge.source &&
            edge.destination === selectedEdge.destination &&
            edge.weight === selectedEdge.weight;

        return `
            <div class="queue-row ${isSelected ? "selected" : ""}">
                <span>${edge.source}</span>
                <span>${edge.destination}</span>
                <span class="queue-weight">${edge.weight}</span>
                <span class="queue-status">
                    ${isSelected ? "Selected" : index === 0 ? "Next" : "Waiting"}
                </span>
            </div>
        `;
    }).join("");
}

// MST TABLE

function renderMSTTable(edges) {
    if (!edges || edges.length === 0) {
        mstBody.innerHTML = `
            <tr>
                <td colspan="4">No MST edges selected yet.</td>
            </tr>
        `;
        return;
    }

    mstBody.innerHTML = edges.map((edge, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${edge.source}</td>
            <td>${edge.destination}</td>
            <td>${edge.weight}</td>
        </tr>
    `).join("");
}

// UPDATE DASHBOARD

function updateDashboard(step) {
    const visitedSize = step.visited.length;
    const edgeSize = step.edges.length;
    const progress = executionSteps.length > 0
        ? (currentStep / (executionSteps.length - 1)) * 100
        : 0;

    visitedCount.textContent = visitedSize;
    edgeCount.textContent = edgeSize;
    totalWeightDisplay.textContent = step.totalWeight;
    remainingCount.textContent = vertices.length - visitedSize;

    stepNumber.textContent = `Step ${currentStep} of ${executionSteps.length - 1}`;
    progressText.textContent = step.title;
    progressBar.style.width = `${progress}%`;

    stepTitle.textContent = step.title;
    stepExplanation.textContent = step.explanation;

    renderQueue(step.queue, step.selectedEdge);
    renderMSTTable(step.edges);

    finalEdges.textContent = step.edges.length;
    finalWeight.textContent = step.totalWeight;

    if (step.visited.length === vertices.length &&
        step.edges.length === vertices.length - 1) {
        finalStatus.textContent = "Completed";
    } else if (currentStep === executionSteps.length - 1) {
        finalStatus.textContent = "Disconnected";
    } else {
        finalStatus.textContent = "In Progress";
    }

    renderGraph(step);
}

// PLAYBACK

function stopPlayback() {
    if (playbackTimer) {
        clearInterval(playbackTimer);
        playbackTimer = null;
    }

    isPlaying = false;
    startButton.textContent = "Start Algorithm";
}

function showStep() {
    if (currentStep >= executionSteps.length) {
        stopPlayback();
        return;
    }

    const step = executionSteps[currentStep];
    updateDashboard(step);

    if (currentStep === executionSteps.length - 1) {
        stopPlayback();
    }
}

function nextStep() {
    stopPlayback();

    if (currentStep < executionSteps.length - 1) {
        currentStep++;
        showStep();
    }
}

function startPlayback() {
    if (isPlaying) {
        stopPlayback();
        return;
    }

    if (currentStep >= executionSteps.length - 1) {
        currentStep = 0;
        showStep();
    }

    if (executionSteps.length <= 1) return;

    isPlaying = true;
    startButton.textContent = "Pause Algorithm";

    const delay = playbackSpeeds[speedSelect.value];

    playbackTimer = setInterval(() => {
        if (currentStep < executionSteps.length - 1) {
            currentStep++;
            showStep();
        } else {
            stopPlayback();
        }
    }, delay);
}

// RESET AND INITIALIZE

function resetAlgorithm() {
    stopPlayback();

    currentStep = 0;

    if (executionSteps.length > 0) {
        showStep();
    }
}

function initializeModule() {
    stopPlayback();

    currentGraph = getSelectedGraph();
    vertices = Object.keys(currentGraph).sort();

    populateStartVertices();
    createVertexPositions();
    buildExecutionSteps();

    currentStep = 0;
    showStep();

    finalStatus.textContent = "Pending";
}

// EVENT LISTENERS

startButton.addEventListener("click", startPlayback);
nextButton.addEventListener("click", nextStep);
resetButton.addEventListener("click", resetAlgorithm);

graphSelect.addEventListener("change", initializeModule);

startVertexSelect.addEventListener("change", initializeModule);

speedSelect.addEventListener("change", () => {
    if (isPlaying) {
        stopPlayback();
        startPlayback();
    }
});

// INITIALIZE PAGE

initializeModule();
