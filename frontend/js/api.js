const todoStorageName = 'todos';
let todos = JSON.parse(localStorage.getItem(todoStorageName)) || [];

function save() {
    localStorage.setItem(todoStorageName, JSON.stringify(todos));
    window.dispatchEvent(new Event('hashchange')); // re-render the page
    // TODO: change event name to todoHasBeenUpdated
}

export function getTodos() {
    return todos;
}

export function addTodo(text) {
    if (!text.trim()) return;
    const newTodo = {
        id: Date.now(), 
        text, 
        isCompleted: false,
    }
    todos.push(newTodo);
    save();
}

export function deleteTodo(todoId) {
    console.log("deleteTodo called");
    console.log(`todoId ${todoId}`);
    console.log(`todos before`);
    todos.forEach(element => {
        console.log(element);
    });
    todos = todos.filter(t => t.id != todoId);
    console.log(`todos after `);
    todos.forEach(element => {
        console.log(element);
    });
    save();
}

export function toggleTodo(todoId) {
    console.log("toggleTodo called");
    console.log(`todoId ${todoId}`);
    console.log(`todos before`);
    todos.forEach(element => {
        console.log(element);
    });
    console.log(`todos before ${todos}`);
    todos = todos.filter(t => t.id == todoId? { ...t, done: !t.isCompleted} : t);
    console.log(`todos after `);
    todos.forEach(element => {
        console.log(element);
    });
    save();
}
