// Arrays to represent the data structures
const stack = [];
const queue = [];

// Grab DOM elements
const stackDiv = document.getElementById("stack");
const queueDiv = document.getElementById("queue");
const log = document.getElementById("log");

// Push value onto the stack (LIFO)
function pushStack() {
    const value = stackInput.value;
    if (!value) return;

    stack.push(value);
    updateLog(`Stack push: ${value}`);
    render();
}

// Pop value from the stack
function popStack() {
    if (stack.length === 0) return;

    const removed = stack.pop();
    updateLog(`Stack pop: ${removed}`);
    render();
}

// Add value to the queue (FIFO)
function enqueue() {
    const value = queueInput.value;
    if (!value) return;

    queue.push(value);
    updateLog(`Queue enqueue: ${value}`);
    render();
}

// Remove value from the queue
function dequeue() {
    if (queue.length === 0) return;

    const removed = queue.shift();
    updateLog(`Queue dequeue: ${removed}`);
    render();
}

// Render both structures visually
function render() {
    stackDiv.innerHTML = "";
    queueDiv.innerHTML = "";

    // Render stack items
    stack.forEach(item => {
        const box = document.createElement("div");
        box.className = "box stack-box";
        box.textContent = item;
        stackDiv.appendChild(box);
    });

    // Render queue items
    queue.forEach(item => {
        const box = document.createElement("div");
        box.className = "box queue-box";
        box.textContent = item;
        queueDiv.appendChild(box);
    });
}

// Update operation log
function updateLog(message) {
    log.textContent = message;
}
