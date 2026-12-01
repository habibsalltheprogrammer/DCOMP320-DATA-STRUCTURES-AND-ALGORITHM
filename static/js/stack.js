
// ==========================================
// STACK DATA STRUCTURE
// Interactive JavaScript Implementation
// ==========================================


// Store stack elements.
let stack = [];

// Store operation history.
let operationHistory = [];


// ==========================================
// DOM ELEMENTS
// ==========================================

const stackInput = document.getElementById("stackInput");

const pushBtn = document.getElementById("pushBtn");
const popBtn = document.getElementById("popBtn");
const peekBtn = document.getElementById("peekBtn");
const displayBtn = document.getElementById("displayBtn");
const checkEmptyBtn = document.getElementById("checkEmptyBtn");
const resetStackBtn = document.getElementById("resetStackBtn");

const stackContainer = document.getElementById("stackContainer");
const emptyStackMessage = document.getElementById("emptyStackMessage");

const stackSize = document.getElementById("stackSize");
const topElement = document.getElementById("topElement");
const stackStatus = document.getElementById("stackStatus");

const stackMessage = document.getElementById("stackMessage");
const stackContents = document.getElementById("stackContents");

const operationExplanation = document.getElementById(
    "operationExplanation"
);

const stackHistoryBody = document.getElementById("stackHistoryBody");


// ==========================================
// STACK METHODS
// ==========================================

// Check whether the stack is empty.
function isEmpty() {
    return stack.length === 0;
}


// ==========================================
// UPDATE STACK VISUALIZATION
// ==========================================

function renderStack() {

    // Remove old stack elements.
    stackContainer.innerHTML = "";

    // Display empty-stack message.
    if (isEmpty()) {

        const emptyMessage = document.createElement("div");

        emptyMessage.className = "empty-stack";

        emptyMessage.innerHTML = `
            <span>∅</span>
            <p>Stack is empty</p>
            <small>Push an element to begin</small>
        `;

        stackContainer.appendChild(emptyMessage);

    } else {

        // Display elements from bottom to top visually.
        stack.forEach((item, index) => {

            const element = document.createElement("div");

            element.className = "stack-item";

            // Highlight the top element.
            if (index === stack.length - 1) {
                element.classList.add("top-item");
            }

            element.textContent = item;

            stackContainer.appendChild(element);

        });

    }

    updateStatistics();
    updateStackContents();
}


// ==========================================
// UPDATE STATISTICS
// ==========================================

function updateStatistics() {

    stackSize.textContent = stack.length;

    topElement.textContent = isEmpty()
        ? "—"
        : stack[stack.length - 1];

    stackStatus.textContent = isEmpty()
        ? "Empty"
        : "Not Empty";

}


// ==========================================
// UPDATE STACK CONTENTS
// ==========================================

function updateStackContents() {

    stackContents.innerHTML = "";

    if (isEmpty()) {

        stackContents.innerHTML = `
            <p>Your stack is currently empty.</p>
        `;

        return;
    }

    // Display contents from top to bottom.
    [...stack].reverse().forEach((item) => {

        const element = document.createElement("span");

        element.className = "content-item";

        element.textContent = item;

        stackContents.appendChild(element);

    });

}


// ==========================================
// DISPLAY MESSAGE
// ==========================================

function showMessage(message, type = "success") {

    stackMessage.textContent = message;

    stackMessage.className = "stack-message " + type;

}


// ==========================================
// UPDATE EXPLANATION
// ==========================================

function showExplanation(title, explanation) {

    operationExplanation.innerHTML = `
        <h3>${title}</h3>
        <p>${explanation}</p>
    `;

}


// ==========================================
// OPERATION HISTORY
// ==========================================

function addHistory(operation, item, result) {

    operationHistory.unshift({
        operation,
        item,
        result
    });

    renderHistory();

}


function renderHistory() {

    stackHistoryBody.innerHTML = "";

    if (operationHistory.length === 0) {

        stackHistoryBody.innerHTML = `
            <tr>
                <td colspan="4">No operations performed yet.</td>
            </tr>
        `;

        return;
    }

    operationHistory.forEach((record, index) => {

        const row = document.createElement("tr");

        const values = [
            operationHistory.length - index,
            record.operation,
            record.item,
            record.result
        ];

        values.forEach((value) => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        stackHistoryBody.appendChild(row);

    });

}


// ==========================================
// PUSH OPERATION
// ==========================================

function push() {

    const item = stackInput.value.trim();

    // Validate input.
    if (item === "") {

        showMessage(
            "Please enter an element before pushing.",
            "error"
        );

        stackInput.focus();

        return;
    }

    // Add element to the top of the stack.
    stack.push(item);

    // Clear input.
    stackInput.value = "";

    // Update visualization.
    renderStack();

    // Show success message.
    showMessage(
        `"${item}" was successfully pushed onto the stack.`
    );

    // Explain operation.
    showExplanation(
        "Push Operation",
        `"${item}" was added to the top of the stack. The stack now contains ${stack.length} element(s).`
    );

    addHistory("Push", item, "Successful");

    stackInput.focus();

}


// ==========================================
// POP OPERATION
// ==========================================

function pop() {

    if (isEmpty()) {

        showMessage(
            "Stack is empty. Cannot pop an element.",
            "error"
        );

        showExplanation(
            "Pop Operation",
            "The stack is empty, so there is no element available to remove."
        );

        addHistory("Pop", "None", "Failed - Stack Empty");

        return;
    }

    // Remove the top element.
    const removedItem = stack.pop();

    renderStack();

    showMessage(
        `"${removedItem}" was removed from the stack.`
    );

    showExplanation(
        "Pop Operation",
        `"${removedItem}" was removed from the top of the stack. This demonstrates the Last In, First Out (LIFO) principle.`
    );

    addHistory("Pop", removedItem, "Successful");

}


// ==========================================
// PEEK OPERATION
// ==========================================

function peek() {

    if (isEmpty()) {

        showMessage(
            "Stack is empty. Nothing to peek.",
            "error"
        );

        showExplanation(
            "Peek Operation",
            "There is no top element because the stack is empty."
        );

        addHistory("Peek", "None", "Failed - Stack Empty");

        return;
    }

    // Read the top element without removing it.
    const topItem = stack[stack.length - 1];

    showMessage(
        `The top element is "${topItem}". The stack was not changed.`
    );

    showExplanation(
        "Peek Operation",
        `"${topItem}" is currently at the top of the stack. Peek only views the element; it does not remove it.`
    );

    addHistory("Peek", topItem, "Successful");

}


// ==========================================
// DISPLAY OPERATION
// ==========================================

function displayStack() {

    if (isEmpty()) {

        showMessage(
            "Stack is empty.",
            "error"
        );

        showExplanation(
            "Display Operation",
            "There are currently no elements to display."
        );

        addHistory("Display", "None", "Stack Empty");

        return;
    }

    const contents = [...stack].reverse().join(", ");

    showMessage(
        `Stack elements from top to bottom: ${contents}`
    );

    showExplanation(
        "Display Operation",
        `The stack contains ${stack.length} element(s). From top to bottom: ${contents}.`
    );

    addHistory("Display", contents, "Successful");

}


// ==========================================
// CHECK EMPTY OPERATION
// ==========================================

function checkEmpty() {

    const empty = isEmpty();

    if (empty) {

        showMessage(
            "Is the stack empty? True",
            "success"
        );

        showExplanation(
            "Check Empty Operation",
            "The stack contains zero elements. The isEmpty() method returns True."
        );

        addHistory("Check Empty", "None", "True");

    } else {

        showMessage(
            "Is the stack empty? False",
            "success"
        );

        showExplanation(
            "Check Empty Operation",
            `The stack contains ${stack.length} element(s). The isEmpty() method returns False.`
        );

        addHistory("Check Empty", "None", "False");

    }

}


// ==========================================
// RESET OPERATION
// ==========================================

function resetStack() {

    if (isEmpty()) {

        showMessage(
            "The stack is already empty.",
            "error"
        );

        return;
    }

    const removedCount = stack.length;

    stack = [];

    renderStack();

    showMessage(
        `Stack reset successfully. ${removedCount} element(s) cleared.`
    );

    showExplanation(
        "Reset Operation",
        "All elements have been removed. The stack is now empty and ready for new operations."
    );

    addHistory(
        "Reset",
        removedCount + " element(s)",
        "Successful"
    );

}


// ==========================================
// BUTTON EVENT LISTENERS
// ==========================================

pushBtn.addEventListener("click", push);

popBtn.addEventListener("click", pop);

peekBtn.addEventListener("click", peek);

displayBtn.addEventListener("click", displayStack);

checkEmptyBtn.addEventListener("click", checkEmpty);

resetStackBtn.addEventListener("click", resetStack);


// Allow Enter key to push an element.
stackInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        push();
    }

});


// ==========================================
// INITIALIZE APPLICATION
// ==========================================

renderStack();

renderHistory();

showExplanation(
    "Ready to begin",
    "Your stack is empty. Enter an element and click Push to begin exploring the LIFO principle."
);

console.log("Stack Data Structure module initialized successfully.");
