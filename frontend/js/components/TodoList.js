import { getTodos, toggleTodo, deleteTodo } from "../api.js";

export function TodoList() {
    const todos = getTodos()
    return `
        <ul id="todo-list">
            ${todos.map(t => `
                <li>
                    <input class="toggle" type="checkbox" ${t.isCompleted ? 'checked' : ''} id="${t.id}" />
                    <span>${t.text}</span>
                    <button class="delete" id="${t.id}">x</button>
                </li>
            `).join('')}
        </ul>
    `;
}

// Handle the toggle checkbox and delete button actions
document.addEventListener('click', e => {
    if (e.target.classList.contains('toggle')) {
        toggleTodo(e.target.id);
    }
    if (e.target.classList.contains('delete')) {
        deleteTodo(e.target.id);
    }
});