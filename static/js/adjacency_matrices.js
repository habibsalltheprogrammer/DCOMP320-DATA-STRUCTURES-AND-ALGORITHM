
/* =========================================
   ADJACENCY MATRICES MODULE
   DSA - DATA STACK AND ALGORITHM
   DCOMP320

   Graph data matches the original
   src/dijkstra_algorithm.py
========================================= */


/* =========================================
   FIGURE 1 GRAPH
========================================= */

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


/* =========================================
   FIGURE 2 GRAPH
========================================= */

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


/* =========================================
   DOM ELEMENTS
========================================= */

const graphSelect = document.getElementById("matrixGraphSelect");
const viewSelect = document.getElementById("matrixViewSelect");
const generateButton = document.getElementById("generateMatrixBtn");

const matrixTitle = document.getElementById("matrixTitle");
const matrixHead = document.getElementById("matrixHead");
const matrixBody = document.getElementById("matrixBody");
const matrixMessage = document.getElementById("matrixMessage");

const vertexCount = document.getElementById("vertexCount");
const edgeCount = document.getElementById("edgeCount");
const matrixSize = document.getElementById("matrixSize");


/* =========================================
   APPLICATION STATE
========================================= */

let selectedCell = null;


/* =========================================
   GET SELECTED GRAPH
========================================= */

function getSelectedGraph() {
    return graphSelect.value === "graph1" ? graph1 : graph2;
}


/* =========================================
   GET SORTED VERTICES
========================================= */

function getVertices(graph) {
    return Object.keys(graph).sort();
}


/* =========================================
   CREATE ADJACENCY MATRIX

   Weighted Matrix:
   Stores the actual edge weights.

   Binary Matrix:
   1 = Connection exists.
   0 = No direct connection.
========================================= */

function createAdjacencyMatrix(graph, displayType) {

    const vertices = getVertices(graph);

    const matrix = [];

    vertices.forEach(rowVertex => {

        const row = [];

        vertices.forEach(columnVertex => {

            const weight = graph[rowVertex][columnVertex] ?? 0;

            if (displayType === "binary") {

                row.push(weight > 0 ? 1 : 0);

            } else {

                row.push(weight);

            }

        });

        matrix.push(row);

    });

    return {
        vertices,
        matrix
    };
}


/* =========================================
   COUNT UNDIRECTED EDGES

   Each edge is counted once,
   even though it appears twice
   in an undirected adjacency list.
========================================= */

function countEdges(graph) {

    let total = 0;

    Object.keys(graph).forEach(vertex => {

        Object.keys(graph[vertex]).forEach(neighbour => {

            if (vertex < neighbour) {
                total++;
            }

        });

    });

    return total;
}


/* =========================================
   UPDATE INFORMATION CARDS
========================================= */

function updateInformation(graph, vertices) {

    vertexCount.textContent = vertices.length;

    edgeCount.textContent = countEdges(graph);

    matrixSize.textContent =
        `${vertices.length} × ${vertices.length}`;

}


/* =========================================
   RENDER MATRIX HEADER
========================================= */

function renderMatrixHeader(vertices) {

    matrixHead.innerHTML = "";

    const headerRow = document.createElement("tr");

    const cornerCell = document.createElement("th");

    cornerCell.textContent = "V";

    headerRow.appendChild(cornerCell);

    vertices.forEach(vertex => {

        const headerCell = document.createElement("th");

        headerCell.textContent = vertex;

        headerRow.appendChild(headerCell);

    });

    matrixHead.appendChild(headerRow);
}


/* =========================================
   RENDER MATRIX BODY
========================================= */

function renderMatrixBody(vertices, matrix, displayType) {

    matrixBody.innerHTML = "";

    vertices.forEach((rowVertex, rowIndex) => {

        const row = document.createElement("tr");

        const rowHeader = document.createElement("th");

        rowHeader.textContent = rowVertex;

        row.appendChild(rowHeader);

        vertices.forEach((columnVertex, columnIndex) => {

            const value = matrix[rowIndex][columnIndex];

            const cell = document.createElement("td");

            cell.textContent = value;

            cell.classList.add("matrix-cell");

            if (rowIndex === columnIndex) {

                cell.classList.add("matrix-diagonal");

            } else if (value > 0) {

                cell.classList.add("matrix-connected");

            } else {

                cell.classList.add("matrix-empty");

            }

            cell.addEventListener("click", () => {

                explainCell(
                    rowVertex,
                    columnVertex,
                    value,
                    displayType,
                    cell
                );

            });

            row.appendChild(cell);

        });

        matrixBody.appendChild(row);

    });

}


/* =========================================
   EXPLAIN SELECTED MATRIX CELL
========================================= */

function explainCell(
    rowVertex,
    columnVertex,
    value,
    displayType,
    cell
) {

    if (selectedCell) {

        selectedCell.classList.remove("selected-cell");

    }

    selectedCell = cell;

    cell.classList.add("selected-cell");


    // DIAGONAL CELL

    if (rowVertex === columnVertex) {

        matrixMessage.textContent =
            `Cell (${rowVertex}, ${columnVertex}): ` +
            `This is a diagonal cell. It represents the vertex ` +
            `compared with itself. Its value is ${value}.`;

        return;
    }


    // NO DIRECT CONNECTION

    if (value === 0) {

        matrixMessage.textContent =
            `Cell (${rowVertex}, ${columnVertex}): ` +
            `There is no direct edge between vertex ${rowVertex} ` +
            `and vertex ${columnVertex}. Therefore, the matrix value is 0.`;

        return;
    }


    // BINARY MATRIX CONNECTION

    if (displayType === "binary") {

        matrixMessage.textContent =
            `Cell (${rowVertex}, ${columnVertex}): ` +
            `Vertex ${rowVertex} is directly connected to vertex ` +
            `${columnVertex}. The binary matrix uses 1 to represent ` +
            `an existing connection.`;

        return;
    }


    // WEIGHTED MATRIX CONNECTION

    matrixMessage.textContent =
        `Cell (${rowVertex}, ${columnVertex}): ` +
        `Vertex ${rowVertex} is directly connected to vertex ` +
        `${columnVertex} with an edge weight of ${value}.`;

}


/* =========================================
   GENERATE AND DISPLAY MATRIX
========================================= */

function generateMatrix() {

    const graph = getSelectedGraph();

    const displayType = viewSelect.value;

    const result = createAdjacencyMatrix(
        graph,
        displayType
    );

    const vertices = result.vertices;

    const matrix = result.matrix;


    // GRAPH NAME

    const graphName =
        graphSelect.value === "graph1"
            ? "Figure 1"
            : "Figure 2";


    // MATRIX TYPE

    const matrixType =
        displayType === "binary"
            ? "Binary Adjacency Matrix"
            : "Weighted Adjacency Matrix";


    // UPDATE TITLE

    matrixTitle.textContent =
        `${graphName} ${matrixType}`;


    // DISPLAY MATRIX

    renderMatrixHeader(vertices);

    renderMatrixBody(
        vertices,
        matrix,
        displayType
    );


    // UPDATE STATISTICS

    updateInformation(graph, vertices);


    // RESET SELECTED CELL

    selectedCell = null;


    // UPDATE MESSAGE

    matrixMessage.textContent =
        `${graphName} matrix generated successfully. ` +
        `It contains ${vertices.length} vertices and ` +
        `${countEdges(graph)} undirected edges.`;

}


/* =========================================
   EVENT LISTENERS
========================================= */

generateButton.addEventListener(
    "click",
    generateMatrix
);

graphSelect.addEventListener(
    "change",
    generateMatrix
);

viewSelect.addEventListener(
    "change",
    generateMatrix
);


/* =========================================
   INITIAL DISPLAY
========================================= */

generateMatrix();
