
// ==========================================
// BINARY TREE TRAVERSAL VISUALIZER
// ==========================================

// Store all 31 nodes.
const totalNodes = 31;

// Store the traversal sequences.
let traversalSequence = [];

// Track the current traversal position.
let currentPosition = 0;

// Track animation state.
let animationTimer = null;
let isPlaying = false;

// Get HTML elements.
const treeNodes = document.getElementById("treeNodes");
const treeConnections = document.getElementById("treeConnections");

const traversalOutput = document.getElementById("traversalOutput");
const traversalDescription = document.getElementById("traversalDescription");
const treeExplanation = document.getElementById("treeExplanation");

const currentTreeNode = document.getElementById("currentTreeNode");
const treeProgressBar = document.getElementById("treeProgressBar");
const treeProgressText = document.getElementById("treeProgressText");
const treeProgressPercentage = document.getElementById("treeProgressPercentage");

const startTraversalBtn = document.getElementById("startTraversalBtn");
const nextNodeBtn = document.getElementById("nextNodeBtn");
const resetTraversalBtn = document.getElementById("resetTraversalBtn");

const treeSpeed = document.getElementById("treeSpeed");

// Store traversal descriptions.
const traversalMethods = {
    preorder: {
        title: "Pre-order Traversal",
        order: "Root → Left → Right",
        description: "Visit the root node first, then traverse the left subtree, followed by the right subtree.",
        explanation: "Pre-order visits each node before visiting its children. This is useful when creating a copy of a tree or generating prefix expressions."
    },

    inorder: {
        title: "In-order Traversal",
        order: "Left → Root → Right",
        description: "Traverse the left subtree first, visit the root node, and then traverse the right subtree.",
        explanation: "In-order traversal visits the left child, then the current node, and finally the right child. For a Binary Search Tree, this produces values in sorted order."
    },

    postorder: {
        title: "Post-order Traversal",
        order: "Left → Right → Root",
        description: "Traverse the left subtree, then the right subtree, and visit the root node last.",
        explanation: "Post-order visits children before their parent. It is useful when deleting trees and evaluating expression trees."
    },

    levelorder: {
        title: "Level-order Traversal",
        order: "Level by Level",
        description: "Visit nodes from left to right, starting at the root and moving down each level.",
        explanation: "Level-order uses a queue. It visits the root first, then its children, continuing level by level until all nodes have been visited."
    }
};

// ==========================================
// BUILD THE BINARY TREE
// ==========================================

// Create a tree node.
function createNode(value) {
    return {
        value: value,
        left: null,
        right: null
    };
}

// Build the complete binary tree.
function buildTree() {
    const nodes = {};

    for (let number = 1; number <= totalNodes; number++) {
        nodes[number] = createNode(number);
    }

    for (let number = 1; number <= 15; number++) {
        nodes[number].left = nodes[number * 2];
        nodes[number].right = nodes[number * 2 + 1];
    }

    return nodes[1];
}

const root = buildTree();

// ==========================================
// TREE TRAVERSAL ALGORITHMS
// ==========================================

// Pre-order: Root, Left, Right.
function preorderTraversal(node, result = []) {
    if (node === null) return result;

    result.push(node.value);

    preorderTraversal(node.left, result);
    preorderTraversal(node.right, result);

    return result;
}

// In-order: Left, Root, Right.
function inorderTraversal(node, result = []) {
    if (node === null) return result;

    inorderTraversal(node.left, result);

    result.push(node.value);

    inorderTraversal(node.right, result);

    return result;
}

// Post-order: Left, Right, Root.
function postorderTraversal(node, result = []) {
    if (node === null) return result;

    postorderTraversal(node.left, result);
    postorderTraversal(node.right, result);

    result.push(node.value);

    return result;
}

// Level-order: Visit level by level.
function levelorderTraversal(node) {
    if (node === null) return [];

    const result = [];
    const queue = [node];

    while (queue.length > 0) {
        const current = queue.shift();

        result.push(current.value);

        if (current.left !== null) {
            queue.push(current.left);
        }

        if (current.right !== null) {
            queue.push(current.right);
        }
    }

    return result;
}

// ==========================================
// DRAW THE TREE
// ==========================================

function drawTree() {
    treeNodes.innerHTML = "";
    treeConnections.innerHTML = "";

    const containerWidth = treeNodes.clientWidth || 1000;
    const treeHeight = treeNodes.clientHeight || 490;

    const positions = {};

    for (let number = 1; number <= totalNodes; number++) {

        const level = Math.floor(Math.log2(number));

        const positionInLevel = number - Math.pow(2, level);

        const nodesInLevel = Math.pow(2, level);

        const x = ((positionInLevel + 0.5) / nodesInLevel) * containerWidth;

        const y = 35 + level * 103;

        positions[number] = { x, y };

        const nodeElement = document.createElement("div");

        nodeElement.className = "tree-node";
        nodeElement.id = `tree-node-${number}`;
        nodeElement.textContent = number;

        nodeElement.style.left = `${x}px`;
        nodeElement.style.top = `${y}px`;

        treeNodes.appendChild(nodeElement);
    }

    // Draw connections between parents and children.
    for (let number = 1; number <= 15; number++) {

        const parent = positions[number];
        const leftChild = positions[number * 2];
        const rightChild = positions[number * 2 + 1];

        drawConnection(parent, leftChild);
        drawConnection(parent, rightChild);
    }
}

// Draw a line between two nodes.
function drawConnection(start, end) {
    const line = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "line"
    );

    line.setAttribute("x1", start.x);
    line.setAttribute("y1", start.y);

    line.setAttribute("x2", end.x);
    line.setAttribute("y2", end.y);

    line.setAttribute("class", "tree-edge");

    treeConnections.appendChild(line);
}

// ==========================================
// SELECT TRAVERSAL METHOD
// ==========================================

function selectTraversal(method) {
    stopAnimation();

    document.querySelectorAll(".traversal-btn").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.method === method
        );
    });

    const details = traversalMethods[method];

    traversalDescription.innerHTML = `
        <h3>${details.title}</h3>
        <p>${details.order}</p>
        <p>${details.description}</p>
    `;

    treeExplanation.textContent = details.explanation;

    if (method === "preorder") {
        traversalSequence = preorderTraversal(root);
    } else if (method === "inorder") {
        traversalSequence = inorderTraversal(root);
    } else if (method === "postorder") {
        traversalSequence = postorderTraversal(root);
    } else if (method === "levelorder") {
        traversalSequence = levelorderTraversal(root);
    }

    resetTraversal();
}

// ==========================================
// UPDATE TRAVERSAL DISPLAY
// ==========================================

function updateProgress() {
    const visited = currentPosition;

    const percentage = Math.round(
        (visited / totalNodes) * 100
    );

    treeProgressBar.style.width = `${percentage}%`;

    treeProgressText.textContent =
        `${visited} / ${totalNodes} Nodes Visited`;

    treeProgressPercentage.textContent = `${percentage}%`;
}

// Highlight the current node.
function showNextNode() {
    if (currentPosition >= traversalSequence.length) {
        finishTraversal();
        return;
    }

    const nodeValue = traversalSequence[currentPosition];

    // Remove previous active highlights.
    document.querySelectorAll(".tree-node").forEach(node => {
        node.classList.remove("active");
    });

    // Highlight the current node.
    const currentNodeElement = document.getElementById(
        `tree-node-${nodeValue}`
    );

    currentNodeElement.classList.remove("visited");
    currentNodeElement.classList.add("active");

    // Mark this node as visited.
    currentTreeNode.textContent = nodeValue;

    // Display the sequence.
    const resultNode = document.createElement("span");

    resultNode.className = "result-node";
    resultNode.textContent = nodeValue;

    traversalOutput.appendChild(resultNode);

    currentPosition++;

    updateProgress();

    treeExplanation.textContent =
        `Step ${currentPosition}: Node ${nodeValue} has been visited. ` +
        `The traversal is following the selected traversal order.`;

    if (currentPosition >= totalNodes) {
        finishTraversal();
    }
}

// ==========================================
// ANIMATION CONTROLS
// ==========================================

function startAnimation() {
    if (isPlaying) {
        stopAnimation();
        return;
    }

    if (currentPosition >= totalNodes) {
        resetTraversal();
    }

    isPlaying = true;

    startTraversalBtn.textContent = "Pause Traversal";

    const delay = Number(treeSpeed.value);

    animationTimer = setInterval(() => {
        showNextNode();

        if (currentPosition >= totalNodes) {
            stopAnimation();
        }
    }, delay);
}

function stopAnimation() {
    if (animationTimer !== null) {
        clearInterval(animationTimer);
        animationTimer = null;
    }

    isPlaying = false;

    startTraversalBtn.textContent = "Start Traversal";
}

function finishTraversal() {
    stopAnimation();

    document.querySelectorAll(".tree-node").forEach(node => {
        node.classList.remove("active");
        node.classList.add("visited");
    });

    currentTreeNode.textContent = "Complete";

    treeExplanation.textContent =
        "Traversal completed successfully. All 31 nodes have been visited.";

    startTraversalBtn.textContent = "Play Again";
}

// ==========================================
// RESET
// ==========================================

function resetTraversal() {
    stopAnimation();

    currentPosition = 0;

    document.querySelectorAll(".tree-node").forEach(node => {
        node.classList.remove("active", "visited");
    });

    traversalOutput.innerHTML =
        "Your traversal sequence will appear here.";

    currentTreeNode.textContent = "—";

    treeProgressBar.style.width = "0%";

    treeProgressText.textContent = "0 / 31 Nodes Visited";

    treeProgressPercentage.textContent = "0%";

    startTraversalBtn.textContent = "Start Traversal";
}

// ==========================================
// BUTTON EVENTS
// ==========================================

document.querySelectorAll(".traversal-btn").forEach(button => {
    button.addEventListener("click", () => {
        selectTraversal(button.dataset.method);
    });
});

startTraversalBtn.addEventListener("click", startAnimation);

nextNodeBtn.addEventListener("click", () => {
    stopAnimation();
    showNextNode();
});

resetTraversalBtn.addEventListener("click", resetTraversal);

// ==========================================
// INITIALIZE VISUALIZER
// ==========================================

selectTraversal("preorder");

drawTree();

// Redraw the tree when the window size changes.
window.addEventListener("resize", drawTree);
