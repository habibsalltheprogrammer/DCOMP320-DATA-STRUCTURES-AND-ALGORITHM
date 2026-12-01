
"use strict";

// =====================================
// DOM ELEMENTS
// =====================================

const diskCount = document.getElementById("diskCount");
const playbackSpeed = document.getElementById("playbackSpeed");

const startBtn = document.getElementById("startBtn");
const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");
const resetBtn = document.getElementById("resetBtn");

const totalMovesDisplay = document.getElementById("totalMoves");
const currentMoveDisplay = document.getElementById("currentMove");
const diskDisplay = document.getElementById("diskDisplay");
const statusDisplay = document.getElementById("statusDisplay");

const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

const stepExplanation = document.getElementById("stepExplanation");
const recursionExplanation = document.getElementById("recursionExplanation");

const moveHistoryBody = document.getElementById("moveHistoryBody");
const historyCount = document.getElementById("historyCount");

// Completion celebration elements
const completionOverlay = document.getElementById("completionOverlay");
const completionMoves = document.getElementById("completionMoves");
const completionMinimum = document.getElementById("completionMinimum");
const completionNote = document.getElementById("completionNote");

const playAgainBtn = document.getElementById("playAgainBtn");
const closeCompletionBtn = document.getElementById("closeCompletionBtn");

const rods = {
    A: document.getElementById("rodA"),
    B: document.getElementById("rodB"),
    C: document.getElementById("rodC")
};

// =====================================
// APPLICATION VARIABLES
// =====================================

let numberOfDisks = 4;
let moves = [];
let currentStep = 0;
let rodState = {};

let playing = false;
let isAnimating = false;

let animationTimer = null;
let activeDiskAnimation = null;
let movingDiskElement = null;
let animationToken = 0;

// =====================================
// PLAYBACK SPEED SETTINGS
// =====================================

const playbackSettings = {
    slow: {
        duration: 1100,
        delay: 400
    },

    normal: {
        duration: 720,
        delay: 250
    },

    fast: {
        duration: 400,
        delay: 100
    }
};

function getPlaybackSettings() {
    const selectedSpeed = playbackSpeed
        ? playbackSpeed.value
        : "normal";

    return playbackSettings[selectedSpeed] ||
        playbackSettings.normal;
}

// =====================================
// GENERATE RECURSIVE MOVES
// =====================================

function generateMoves(disks, source, auxiliary, destination) {
    if (disks === 1) {
        moves.push({
            disk: 1,
            from: source,
            to: destination
        });
        return;
    }

    generateMoves(disks - 1, source, destination, auxiliary);

    moves.push({
        disk: disks,
        from: source,
        to: destination
    });

    generateMoves(disks - 1, auxiliary, source, destination);
}

// =====================================
// INITIALIZE RODS
// =====================================

function initializeRods() {
    rodState = {
        A: [],
        B: [],
        C: []
    };

    for (let disk = numberOfDisks; disk >= 1; disk--) {
        rodState.A.push(disk);
    }
}

// =====================================
// RENDER DISKS
// =====================================

function renderRods() {
    Object.keys(rods).forEach(rodName => {
        rods[rodName].innerHTML = "";

        rodState[rodName].forEach(disk => {
            const diskElement = document.createElement("div");

            diskElement.className = `disk disk-${disk}`;

            const width = 38 + (disk / numberOfDisks) * 55;

            diskElement.style.width = `${width}%`;
            diskElement.title = `Disk ${disk}`;

            rods[rodName].appendChild(diskElement);
        });
    });
}

// =====================================
// UPDATE STATISTICS
// =====================================

function updateDashboard() {
    totalMovesDisplay.textContent = moves.length;
    currentMoveDisplay.textContent = currentStep;
    diskDisplay.textContent = numberOfDisks;

    const percentage = moves.length === 0
        ? 0
        : Math.round((currentStep / moves.length) * 100);

    progressText.textContent = `${percentage}%`;
    progressBar.style.width = `${percentage}%`;

    previousBtn.disabled = currentStep === 0 || isAnimating;
    nextBtn.disabled = currentStep === moves.length || isAnimating;

    if (currentStep === moves.length) {
        statusDisplay.textContent = "Completed";
    } else if (playing) {
        statusDisplay.textContent = "Running";
    } else if (currentStep === 0) {
        statusDisplay.textContent = "Ready";
    } else {
        statusDisplay.textContent = "Paused";
    }
}

// =====================================
// CURRENT STEP EXPLANATION
// =====================================

function explainCurrentStep() {
    if (currentStep === 0) {
        stepExplanation.textContent =
            `Ready to begin. All ${numberOfDisks} disks are on Rod A. ` +
            "The objective is to move every disk to Rod C.";

        return;
    }

    const move = moves[currentStep - 1];

    stepExplanation.textContent =
        `Move ${currentStep}: Move Disk ${move.disk} from Rod ${move.from} ` +
        `to Rod ${move.to}. Remember that a larger disk cannot be placed ` +
        "on a smaller disk.";
}

// =====================================
// RECURSION EXPLANATION
// =====================================

function explainRecursion() {
    if (currentStep === 0) {
        recursionExplanation.textContent =
            `The algorithm begins with ${numberOfDisks} disks. ` +
            "It recursively moves smaller groups of disks to the auxiliary " +
            "rod before moving the largest disk. The base case occurs " +
            "when only one disk remains.";

        return;
    }

    const move = moves[currentStep - 1];

    if (move.disk === 1) {
        recursionExplanation.textContent =
            `Base case: Disk 1 is moved from Rod ${move.from} to Rod ${move.to}. ` +
            "The smallest subproblem has been solved. Recursion uses this " +
            "simple operation as part of the larger solution.";
    } else {
        recursionExplanation.textContent =
            `Recursive operation: Disk ${move.disk} moves from Rod ` +
            `${move.from} to Rod ${move.to}. Before moving this larger disk, ` +
            `the algorithm solves smaller subproblems involving ` +
            `${move.disk - 1} disk(s).`;
    }

    if (currentStep === moves.length) {
        recursionExplanation.textContent +=
            " All recursive operations are now complete. The solution has been reached.";
    }
}

// =====================================
// RENDER MOVE HISTORY
// =====================================

function renderMoveHistory() {
    historyCount.textContent =
        `${currentStep} of ${moves.length} Moves`;

    if (moves.length === 0) {
        moveHistoryBody.innerHTML = `
            <tr>
                <td colspan="5" class="empty-history">
                    No moves yet. Start the simulation to view move history.
                </td>
            </tr>
        `;
        return;
    }

    moveHistoryBody.innerHTML = moves.map((move, index) => {
        const moveNumber = index + 1;

        let status = "Pending";
        let statusClass = "pending";
        let rowClass = "";

        if (moveNumber <= currentStep) {
            status = "Completed";
            statusClass = "";
        }

        if (moveNumber === currentStep) {
            rowClass = "current-history-move";
        }

        return `
            <tr class="${rowClass}">
                <td class="history-move-number">${moveNumber}</td>
                <td>Disk ${move.disk}</td>
                <td>Rod ${move.from}</td>
                <td>Rod ${move.to}</td>
                <td>
                    <span class="history-status ${statusClass}">
                        ${status}
                    </span>
                </td>
            </tr>
        `;
    }).join("");

    const currentRow = moveHistoryBody.querySelector(
        ".current-history-move"
    );

    if (currentRow) {
        currentRow.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    }
}

// =====================================
// APPLY ONE DISK MOVE
// =====================================

function applyMove(move) {
    const disk = rodState[move.from].pop();

    if (disk !== move.disk) {
        throw new Error("Invalid Tower of Hanoi move.");
    }

    const destination = rodState[move.to];
    const topDisk = destination[destination.length - 1];

    if (topDisk !== undefined && topDisk < disk) {
        throw new Error(
            "A larger disk cannot be placed on a smaller disk."
        );
    }

    destination.push(disk);
}

// =====================================
// DISPLAY A PARTICULAR STEP
// =====================================

function showStep(step) {
    initializeRods();

    for (let i = 0; i < step; i++) {
        applyMove(moves[i]);
    }

    currentStep = step;

    renderRods();
    updateDashboard();
    explainCurrentStep();
    explainRecursion();
    renderMoveHistory();
}

// =====================================
// COMPLETION CELEBRATION
// =====================================

function showCompletion() {
    const minimumMoves = Math.pow(2, numberOfDisks) - 1;

    completionMoves.textContent = moves.length;
    completionMinimum.textContent = minimumMoves;

    if (moves.length === minimumMoves) {
        completionNote.textContent =
            "Perfect! You completed the challenge using the minimum " +
            "number of moves possible.";
    } else {
        completionNote.textContent =
            "Challenge completed! You successfully moved every disk " +
            "to Rod C.";
    }

    completionOverlay.hidden = false;
    completionOverlay.setAttribute("aria-hidden", "false");

    playAgainBtn.focus();
}

// =====================================
// HIDE COMPLETION CELEBRATION
// =====================================

function hideCompletion() {
    completionOverlay.hidden = true;
    completionOverlay.setAttribute("aria-hidden", "true");
}

// =====================================
// CANCEL DISK ANIMATION
// =====================================

function cancelDiskAnimation() {
    animationToken++;

    if (activeDiskAnimation) {
        activeDiskAnimation.cancel();
        activeDiskAnimation = null;
    }

    if (movingDiskElement) {
        movingDiskElement.remove();
        movingDiskElement = null;
    }

    Object.values(rods).forEach(rod => {
        rod.classList.remove(
            "rod-source-active",
            "rod-destination-active"
        );
    });

    isAnimating = false;
}

// =====================================
// FINISH THE SIMULATION
// =====================================

function completeSimulation() {
    stopAnimation();

    statusDisplay.textContent = "Completed";

    stepExplanation.textContent =
        `Congratulations! All ${numberOfDisks} disks have been ` +
        `moved successfully from Rod A to Rod C in ${moves.length} moves.`;

    explainRecursion();
    updateDashboard();

    showCompletion();
}

// =====================================
// NEXT MOVE - SMOOTH DISK ANIMATION
// =====================================

async function nextMove() {
    if (isAnimating) return;

    if (currentStep >= moves.length) {
        stopAnimation();
        return;
    }

    const move = moves[currentStep];

    const sourceRod = rods[move.from];
    const destinationRod = rods[move.to];

    sourceRod.classList.add("rod-source-active");
    destinationRod.classList.add("rod-destination-active");

    const sourceDisk = sourceRod.lastElementChild;

    if (!sourceDisk) {
        sourceRod.classList.remove("rod-source-active");
        destinationRod.classList.remove("rod-destination-active");
        return;
    }

    isAnimating = true;
    updateDashboard();

    const token = ++animationToken;

    const sourceRect = sourceDisk.getBoundingClientRect();
    const destinationRect = destinationRod.getBoundingClientRect();

    const destinationTopDisk = destinationRod.lastElementChild;

    const targetTop = destinationTopDisk
        ? destinationTopDisk.getBoundingClientRect().top -
            sourceRect.height - 4
        : destinationRect.bottom - sourceRect.height - 10;

    const targetLeft =
        destinationRect.left +
        (destinationRect.width - sourceRect.width) / 2;

    const horizontalDistance = targetLeft - sourceRect.left;
    const verticalDistance = targetTop - sourceRect.top;

    const movingDisk = sourceDisk.cloneNode(true);

    movingDisk.style.position = "fixed";
    movingDisk.style.left = `${sourceRect.left}px`;
    movingDisk.style.top = `${sourceRect.top}px`;
    movingDisk.style.width = `${sourceRect.width}px`;
    movingDisk.style.height = `${sourceRect.height}px`;
    movingDisk.style.margin = "0";
    movingDisk.style.zIndex = "9999";
    movingDisk.style.pointerEvents = "none";
    movingDisk.style.boxSizing = "border-box";

    document.body.appendChild(movingDisk);

    movingDiskElement = movingDisk;

    const settings = getPlaybackSettings();

    const animation = movingDisk.animate(
        [
            {
                transform: "translate(0px, 0px)",
                offset: 0
            },
            {
                transform: "translate(0px, -75px)",
                offset: 0.25
            },
            {
                transform: `translate(${horizontalDistance}px, -75px)`,
                offset: 0.70
            },
            {
                transform: `translate(${horizontalDistance}px, ${verticalDistance}px)`,
                offset: 1
            }
        ],
        {
            duration: settings.duration,
            easing: "ease-in-out",
            fill: "forwards"
        }
    );

    activeDiskAnimation = animation;

    try {
        await animation.finished;

        if (token !== animationToken) return;

        showStep(currentStep + 1);

        if (currentStep === moves.length) {
            completeSimulation();
        }

    } catch (error) {
        if (error.name !== "AbortError") {
            console.error("Disk animation error:", error);
        }

    } finally {
        if (token === animationToken) {
            movingDisk.remove();

            movingDiskElement = null;
            activeDiskAnimation = null;
            isAnimating = false;

            sourceRod.classList.remove("rod-source-active");
            destinationRod.classList.remove("rod-destination-active");

            updateDashboard();
        }
    }
}

// =====================================
// PREVIOUS MOVE
// =====================================

function previousMove() {
    if (isAnimating) return;

    stopAnimation();

    if (currentStep > 0) {
        hideCompletion();
        showStep(currentStep - 1);
    }
}

// =====================================
// AUTOMATIC PLAYBACK
// =====================================

function scheduleAutomaticMove() {
    if (!playing) return;

    if (currentStep >= moves.length) {
        completeSimulation();
        return;
    }

    nextMove().then(() => {
        if (!playing) return;

        if (currentStep >= moves.length) {
            completeSimulation();
            return;
        }

        const settings = getPlaybackSettings();

        animationTimer = setTimeout(
            scheduleAutomaticMove,
            settings.delay
        );
    });
}

// =====================================
// START / PAUSE PLAYBACK
// =====================================

function startAnimation() {
    if (playing) {
        stopAnimation();
        return;
    }

    if (isAnimating) return;

    if (currentStep === moves.length) {
        hideCompletion();
        showStep(0);
    }

    playing = true;
    startBtn.textContent = "Ⅱ Pause";

    updateDashboard();

    scheduleAutomaticMove();
}

// =====================================
// STOP PLAYBACK
// =====================================

function stopAnimation() {
    if (animationTimer !== null) {
        clearTimeout(animationTimer);
        animationTimer = null;
    }

    playing = false;

    cancelDiskAnimation();

    startBtn.textContent = "▶ Start";

    updateDashboard();
}

// =====================================
// RESET SIMULATION
// =====================================

function resetSimulation() {
    stopAnimation();

    hideCompletion();

    numberOfDisks = Number(diskCount.value);

    moves = [];

    generateMoves(numberOfDisks, "A", "B", "C");

    initializeRods();

    currentStep = 0;

    renderRods();
    updateDashboard();
    explainCurrentStep();
    explainRecursion();
    renderMoveHistory();
}

// =====================================
// COMPLETION BUTTONS
// =====================================

playAgainBtn.addEventListener("click", () => {
    resetSimulation();
    startAnimation();
});

closeCompletionBtn.addEventListener("click", hideCompletion);

// =====================================
// BUTTON EVENT LISTENERS
// =====================================

startBtn.addEventListener("click", startAnimation);

nextBtn.addEventListener("click", async () => {
    if (isAnimating) return;

    stopAnimation();

    await nextMove();
});

previousBtn.addEventListener("click", previousMove);

resetBtn.addEventListener("click", resetSimulation);

diskCount.addEventListener("change", resetSimulation);

// =====================================
// PLAYBACK SPEED CHANGE
// =====================================

playbackSpeed.addEventListener("change", () => {
    const selected = playbackSpeed.value;

    console.log(
        `Playback speed changed to: ${selected}`
    );
});

// =====================================
// INITIALIZE APPLICATION
// =====================================

resetSimulation();
