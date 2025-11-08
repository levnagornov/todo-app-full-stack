import { addTodo } from '../api.js';

export function TodoForm() {
    return `
    <form id="todo-form">
        <label for="todo-input">Todo name: <input type="text" name="todo-input" id="todo-input" placeholder="Enter todo here..."/></label>
        <button type="submit">Add</button>
    </form>
    `;
}

// Attach handler after render
document.addEventListener('submit', e => {
    if (e.target.id == 'todo-form') {
        e.preventDefault();
        const input = document.getElementById("todo-input");
        addTodo(input.value);
        input.value = '';
    }
});