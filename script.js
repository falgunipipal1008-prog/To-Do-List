const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const countSpan = document.getElementById('count');
const progressText = document.getElementById('progress-text');

// Initialize Icons
lucide.createIcons();

function updateStats() {
    const tasks = document.querySelectorAll('li');
    const completed = document.querySelectorAll('li.completed');
    const remaining = tasks.length - completed.length;
    
    countSpan.innerText = remaining;
    
    const percentage = tasks.length > 0 ? Math.round((completed.length / tasks.length) * 100) : 0;
    progressText.innerText = `${percentage}%`;
}

function addTask() {
    if (input.value.trim() === "") return;

    const li = document.createElement('li');
    li.innerHTML = `
        <input type="checkbox" class="task-check">
        <span>${input.value}</span>
        <i data-lucide="trash-2" class="delete-task"></i>
    `;

    // Event: Toggle Complete
    li.querySelector('.task-check').addEventListener('change', (e) => {
        li.classList.toggle('completed', e.target.checked);
        updateStats();
    });

    // Event: Remove
    li.querySelector('.delete-task').addEventListener('click', () => {
        li.style.transform = "translateX(20px)";
        li.style.opacity = "0";
        setTimeout(() => {
            li.remove();
            updateStats();
        }, 200);
    });

    todoList.appendChild(li);
    lucide.createIcons(); // Refresh icons for new element
    input.value = "";
    updateStats();
}

addBtn.addEventListener('click', addTask);
input.addEventListener('keypress', (e) => { if (e.key === 'Enter') addTask(); });

document.getElementById('clear-btn').addEventListener('click', () => {
    document.querySelectorAll('li.completed').forEach(el => el.remove());
    updateStats();
});