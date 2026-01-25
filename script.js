const stack = [];
const queue = [];

// Stack operations
function push() {
    const val = document.getElementById("stack-input").value;
    if (!val) return;
    stack.push(val);
    renderStack();
}

function pop() {
    stack.pop();
    renderStack();
}

function renderStack() {
    const el = document.getElementById("stack");
    el.innerHTML = "";
    [...stack].reverse().forEach(v => {
        const div = document.createElement("div");
        div.className = "box";
        div.textContent = v;
        el.appendChild(div);
    });
}

// Queue operations
function enqueue() {
    const val = document.getElementById("queue-input").value;
    if (!val) return;
    queue.push(val);
    renderQueue();
}

function dequeue() {
    queue.shift();
    renderQueue();
}

function renderQueue() {
    const el = document.getElementById("queue");
    el.innerHTML = "";
    queue.forEach(v => {
        const div = document.createElement("div");
        div.className = "box";
        div.textContent = v;
        el.appendChild(div);
    });
}