import { Home } from "./pages/Home.js";
import { About } from "./pages/About.js";

export function router() {
    const app = document.getElementById('app');
    const route = window.location.hash.slice(1) || '/';

    switch (route) {
        case '/':
            app.innerHTML = Home();
            break;
        case '/about':
            app.innerHTML = About();
            break;
        default:
            app.innerHTML = `<h2>404 Not Found</h2>`;
    }
}