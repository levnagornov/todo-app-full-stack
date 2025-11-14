import { Navbar } from './components/Navbar.js';
import { router } from './router.js';

const navbar = document.getElementById('navbar');
navbar.innerHTML = Navbar(); 

window.addEventListener('hashchange', router);
window.addEventListener('load', router);