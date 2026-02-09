/**
 * WEEK 9: ADVANCED OOP TO-DO APP
 */

// --- Day 4: ES6 Classes & Constructors ---
class Task {
    constructor(text, completed = false) {
        this.id = Date.now(); // Unique ID using timestamp
        this.text = text;
        this.completed = completed;
    }
}

class TodoApp {
    constructor() {
        // --- State Management ---
        this.tasks = this.loadFromStorage();
        
        // --- DOM Elements ---
        this.todoForm = document.querySelector('#todo-form');
        this.todoInput = document.querySelector('#todo-input');
        this.todoList = document.querySelector('#todo-list');

        // --- Day 2 & 5: Initialization ---
        this.init();
    }

    init() {
        // Day 2: Using Arrow Functions to preserve 'this' context of the TodoApp instance
        this.todoForm.addEventListener('submit', (e) => this.addTask(e));
        
        // Day 4: Event Delegation for clicks on the list
        this.todoList.addEventListener('click', (e) => this.handleAction(e));

        this.render();
    }

    addTask(e) {
        e.preventDefault();
        const text = this.todoInput.value.trim();
        
        if (text !== "") {
            const newTask = new Task(text); // Create instance of Task class
            this.tasks.push(newTask);
            this.syncStorage();
            this.render();
            this.todoInput.value = '';
        }
    }

    handleAction(e) {
        const item = e.target.closest('li');
        if (!item) return;
        
        const taskId = Number(item.dataset.id);

        // Delete Logic
        if (e.target.classList.contains('delete-btn')) {
            this.tasks = this.tasks.filter(t => t.id !== taskId);
        }

        // Toggle Status Logic
        if (e.target.classList.contains('complete-checkbox')) {
            const task = this.tasks.find(t => t.id === taskId);
            if (task) task.completed = !task.completed;
        }

        this.syncStorage();
        this.render();
    }

    // --- Day 5: LocalStorage Persistence ---
    syncStorage() {
        localStorage.setItem('oop_tasks', JSON.stringify(this.tasks));
    }

    loadFromStorage() {
        const saved = localStorage.getItem('oop_tasks');
        return saved ? JSON.parse(saved) : [];
    }

    // --- UI Rendering ---
    render() {
        this.todoList.innerHTML = '';
        
        this.tasks.forEach(task => {
            const li = document.createElement('li');
            if (task.completed) li.classList.add('completed');
            li.dataset.id = task.id; // Store ID in dataset for lookup

            li.innerHTML = `
                <div class="task-content">
                    <input type="checkbox" class="complete-checkbox" ${task.completed ? 'checked' : ''}>
                    <span>${task.text}</span>
                </div>
                <button class="delete-btn">Delete</button>
            `;
            this.todoList.appendChild(li);
        });
    }
}

// Instantiate the application
const app = new TodoApp();