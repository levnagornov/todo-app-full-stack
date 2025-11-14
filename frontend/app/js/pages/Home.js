import { TodoForm } from "../components/TodoForm.js";
import { TodoList } from "../components/TodoList.js";

export function Home() {
    return `
        <h1>Welcome to the todo-app!</h1>
        ${TodoForm()}
        ${TodoList()}
    `;
}