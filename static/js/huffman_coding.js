
/* =========================================
   HUFFMAN CODING VISUALIZER
   Based on the original Python assignment
   ========================================= */

// Original assignment frequencies
const frequencies = {
    a: 2,
    b: 4,
    c: 8,
    d: 16,
    e: 16
};

// DOM elements
const frequencyTableBody = document.getElementById("frequencyTableBody");
const huffmanTree = document.getElementById("huffmanTree");
const priorityQueue = document.getElementById("priorityQueue");
const huffmanCodesBody = document.getElementById("huffmanCodesBody");

const startBtn = document.getElementById("startHuffmanBtn");
const nextBtn = document.getElementById("nextHuffmanBtn");
const resetBtn = document.getElementById("resetHuffmanBtn");
const speedSelect = document.getElementById("huffmanSpeed");

const constructionStep = document.getElementById("constructionStep");
const constructionPercentage = document.getElementById("constructionPercentage");
const constructionProgressBar = document.getElementById("constructionProgressBar");

const constructionTitle = document.getElementById("constructionTitle");
const constructionExplanation = document.getElementById("constructionExplanation");
const treeStatus = document.getElementById("treeStatus");

const originalTextInput = document.getElementById("originalText");
const encodeTextBtn = document.getElementById("encodeTextBtn");
const encodedOutput = document.getElementById("encodedOutput");
const encodedBitCount = document.getElementById("encodedBitCount");

const originalCharacterCount = document.getElementById("originalCharacterCount");
const encodedLength = document.getElementById("encodedLength");
const averageBits = document.getElementById("averageBits");

// Application state
let steps = [];
let currentStep = 0;
let completedTree = null;
let generatedCodes = {};
let isPlaying = false;
let playbackTimer = null;

// Animation speed settings
const speedSettings = {
    slow: 1600,
    normal: 1000,
    fast: 500
};

// Create a Huffman node
class HuffmanNode {
    constructor(symbol, frequency, id) {
        this.symbol = symbol;
        this.frequency = frequency;
        this.id = id;
        this.left = null;
        this.right = null;
    }
}

// Priority queue insertion
function insertNode(queue, node) {
    queue.push(node);

    queue.sort((a, b) => {
        return a.frequency - b.frequency;
    });
}

// Generate a unique identifier
let nodeCounter = 0;

function createNode(symbol, frequency) {
    nodeCounter++;

    return new HuffmanNode(
        symbol,
        frequency,
        `node-${nodeCounter}`
    );
}

// Display the original frequencies
function renderFrequencyTable() {
    const totalFrequency = Object.values(frequencies)
        .reduce((sum, value) => sum + value, 0);

    frequencyTableBody.innerHTML = "";

    Object.entries(frequencies).forEach(([symbol, frequency]) => {
        const percentage = (frequency / totalFrequency) * 100;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${symbol}</td>
            <td>${frequency}</td>
            <td>${percentage.toFixed(2)}%</td>
        `;

        frequencyTableBody.appendChild(row);
    });
}

// Build the Huffman tree and record every operation
function buildHuffmanTree() {
    const queue = [];
    const constructionSteps = [];

    nodeCounter = 0;

    // Insert all original characters
    Object.entries(frequencies).forEach(([symbol, frequency]) => {
        insertNode(queue, createNode(symbol, frequency));
    });

    constructionSteps.push({
        title: "Initial Priority Queue",
        explanation: "All five character nodes have been inserted into the min-heap. The two smallest frequencies will be selected first.",
        queue: [...queue],
        root: null,
        merged: null
    });

    // Combine the two smallest nodes repeatedly
    while (queue.length > 1) {
        const leftNode = queue.shift();
        const rightNode = queue.shift();

        const parentNode = createNode(
            null,
            leftNode.frequency + rightNode.frequency
        );

        parentNode.left = leftNode;
        parentNode.right = rightNode;

        insertNode(queue, parentNode);

        constructionSteps.push({
            title: `Combine ${leftNode.frequency} + ${rightNode.frequency}`,
            explanation: `The algorithm removes the two smallest nodes (${leftNode.frequency} and ${rightNode.frequency}), combines them into a parent node with frequency ${parentNode.frequency}, and inserts the parent back into the priority queue.`,
            queue: [...queue],
            root: parentNode,
            merged: [leftNode.id, rightNode.id, parentNode.id]
        });
    }

    return {
        root: queue[0],
        steps: constructionSteps
    };
}

// Generate binary codes from the completed tree
function generateHuffmanCodes(root) {
    const codes = {};

    function traverse(node, code) {
        if (!node) return;

        if (node.symbol !== null) {
            codes[node.symbol] = code;
            return;
        }

        traverse(node.left, code + "0");
        traverse(node.right, code + "1");
    }

    traverse(root, "");

    return codes;
}

// Render the priority queue
function renderPriorityQueue(queue) {
    priorityQueue.innerHTML = "";

    if (!queue || queue.length === 0) {
        priorityQueue.innerHTML = `
            <p class="queue-placeholder">Priority queue is empty.</p>
        `;
        return;
    }

    queue.forEach(node => {
        const item = document.createElement("div");
        item.className = "queue-node";

        const label = node.symbol !== null
            ? node.symbol
            : "Parent";

        item.innerHTML = `
            <strong>${node.frequency}</strong>
            <span>${label}</span>
        `;

        priorityQueue.appendChild(item);
    });
}

// Create a tree diagram using HTML and CSS
function createTreeDiagram(node, depth = 0) {
    if (!node) return "";

    const label = node.symbol !== null
        ? node.symbol
        : node.frequency;

    const nodeClass = node.symbol !== null
        ? "leaf-node"
        : "parent-node";

    if (node.symbol !== null) {
        return `
            <div class="tree-branch">
                <div class="tree-node ${nodeClass}">
                    <strong>${label}</strong>
                    <span>${node.frequency}</span>
                </div>
            </div>
        `;
    }

    return `
        <div class="tree-branch">
            <div class="tree-node ${nodeClass}">
                <strong>${label}</strong>
                <span>${node.frequency}</span>
            </div>

            <div class="tree-children">
                <div class="tree-child left-child">
                    <span class="edge-label">0</span>
                    ${createTreeDiagram(node.left, depth + 1)}
                </div>

                <div class="tree-child right-child">
                    <span class="edge-label">1</span>
                    ${createTreeDiagram(node.right, depth + 1)}
                </div>
            </div>
        </div>
    `;
}

// Render the current tree
function renderTree(root) {
    if (!root) {
        huffmanTree.innerHTML = `
            <div class="tree-placeholder">
                <span>HUFFMAN TREE</span>
                <p>Press Start Construction to build the tree.</p>
            </div>
        `;

        return;
    }

    huffmanTree.innerHTML = `
        <div class="tree-diagram">
            ${createTreeDiagram(root)}
        </div>
    `;
}

// Display generated codes
function renderHuffmanCodes(codes) {
    huffmanCodesBody.innerHTML = "";

    Object.entries(codes)
        .sort((a, b) => a[0].localeCompare(b[0]))
        .forEach(([symbol, code]) => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${symbol}</td>
                <td>${frequencies[symbol]}</td>
                <td><strong>${code}</strong></td>
                <td>${code.length} bits</td>
            `;

            huffmanCodesBody.appendChild(row);
        });
}

// Update progress information
function updateProgress() {
    const totalSteps = steps.length - 1;

    const percentage = totalSteps === 0
        ? 0
        : Math.round((currentStep / totalSteps) * 100);

    constructionStep.textContent =
        `Step ${currentStep} of ${totalSteps}`;

    constructionPercentage.textContent = `${percentage}%`;

    constructionProgressBar.style.width = `${percentage}%`;
}

// Display a construction step
function showStep(index) {
    if (index < 0 || index >= steps.length) return;

    currentStep = index;

    const step = steps[index];

    renderPriorityQueue(step.queue);
    renderTree(step.root);

    constructionTitle.textContent = step.title;
    constructionExplanation.textContent = step.explanation;

    updateProgress();

    if (index === 0) {
        treeStatus.textContent = "Initial queue";
    } else if (index === steps.length - 1) {
        treeStatus.textContent = "Tree completed";
    } else {
        treeStatus.textContent = "Constructing tree";
    }

    nextBtn.disabled = index === steps.length - 1;

    if (index === steps.length - 1) {
        renderTree(completedTree);
        renderHuffmanCodes(generatedCodes);

        constructionTitle.textContent = "Huffman Tree Completed!";
        constructionExplanation.textContent =
            "The final root contains frequency 46. All five characters now have their Huffman binary codes.";

        treeStatus.textContent = "Completed";
    }
}

// Stop automatic playback
function stopPlayback() {
    isPlaying = false;

    if (playbackTimer !== null) {
        clearTimeout(playbackTimer);
        playbackTimer = null;
    }

    startBtn.textContent = "Start Construction";
}

// Move to the next step
function nextStep() {
    if (currentStep < steps.length - 1) {
        showStep(currentStep + 1);
    }
}

// Automatic construction playback
function playConstruction() {
    if (isPlaying) {
        stopPlayback();
        return;
    }

    if (currentStep >= steps.length - 1) {
        showStep(0);
    }

    isPlaying = true;
    startBtn.textContent = "Pause Construction";

    function playNext() {
        if (!isPlaying) return;

        if (currentStep >= steps.length - 1) {
            stopPlayback();
            return;
        }

        nextStep();

        const delay = speedSettings[speedSelect.value];

        playbackTimer = setTimeout(playNext, delay);
    }

    playbackTimer = setTimeout(playNext, speedSettings[speedSelect.value]);
}

// Start construction
function startConstruction() {
    stopPlayback();

    const result = buildHuffmanTree();

    steps = result.steps;
    completedTree = result.root;
    generatedCodes = generateHuffmanCodes(completedTree);

    showStep(0);

    playConstruction();
}

// Reset the visualizer
function resetVisualizer() {
    stopPlayback();

    steps = [];
    currentStep = 0;
    completedTree = null;
    generatedCodes = {};

    nodeCounter = 0;

    renderPriorityQueue([]);
    renderTree(null);

    huffmanCodesBody.innerHTML = `
        <tr>
            <td colspan="4" class="empty-table">
                Complete tree construction to generate codes.
            </td>
        </tr>
    `;

    constructionTitle.textContent = "Waiting to begin";

    constructionExplanation.textContent =
        "The algorithm will select the two nodes with the smallest frequencies and combine them.";

    treeStatus.textContent = "Ready to build";

    constructionStep.textContent = "Step 0 of 4";
    constructionPercentage.textContent = "0%";
    constructionProgressBar.style.width = "0%";

    nextBtn.disabled = false;

    encodedOutput.textContent = "Encoded result will appear here.";
    encodedBitCount.textContent = "0 bits";
    encodedLength.textContent = "0";
    averageBits.textContent = "0";
}

// Encode text using the generated codes
function encodeText() {
    if (!completedTree || Object.keys(generatedCodes).length === 0) {
        alert("Please complete the Huffman tree construction first.");
        return;
    }

    const originalText = originalTextInput.value;

    if (!originalText) {
        alert("Please enter some text to encode.");
        return;
    }

    const invalidCharacters = [
        ...new Set(
            [...originalText].filter(character =>
                !Object.prototype.hasOwnProperty.call(
                    generatedCodes,
                    character
                )
            )
        )
    ];

    if (invalidCharacters.length > 0) {
        alert(
            `Unsupported character(s): ${invalidCharacters.join(", ")}. Use only a, b, c, d and e.`
        );
        return;
    }

    let encoded = "";

    for (const character of originalText) {
        encoded += generatedCodes[character];
    }

    encodedOutput.textContent = encoded;
    encodedBitCount.textContent = `${encoded.length} bits`;

    originalCharacterCount.textContent = originalText.length;
    encodedLength.textContent = encoded.length;

    const average = encoded.length / originalText.length;

    averageBits.textContent = average.toFixed(2);
}

// Initialize the visualizer
function initializeVisualizer() {
    renderFrequencyTable();

    originalCharacterCount.textContent =
        Object.values(frequencies).reduce((sum, value) => sum + value, 0);

    renderPriorityQueue([]);
    renderTree(null);
}

// Event listeners
startBtn.addEventListener("click", startConstruction);

nextBtn.addEventListener("click", () => {
    stopPlayback();
    nextStep();
});

resetBtn.addEventListener("click", resetVisualizer);

encodeTextBtn.addEventListener("click", encodeText);

// Initialize
initializeVisualizer();
