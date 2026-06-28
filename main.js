 const todoForm = document.getElementById('todo-form');

const todoInput = document.getElementById('todo-input');

const todoList = document.getElementById('todo-list');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    function saveAndRender() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}


function renderTasks() {
    todoList.innerHTML = '';
    
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${task.completed ? 'completed' : ''}`;

        li.innerHTML = `
            <span class="todo-text">${task.text}</span>
            <div class="actions">
                <button class="action-btn" onclick="toggleComplete(${index})" title="${task.completed ? 'Mark Incomplete' : 'Mark Complete'}">
                    ${task.completed ? '🔄' : '☑️'}
                </button>
                <button class="action-btn" onclick="deleteTask(${index})" title="Delete Task">✖️</button>
            </div>
        `;

        todoList.appendChild(li);
    });
}

// Add a new task
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const taskText = todoInput.value.trim();
    if (!taskText) return;

    tasks.push({
        text: taskText,
        completed: false
    });

    todoInput.value = '';
    saveAndRender();
});

// Toggle complete status
window.toggleComplete = function(index) {
    tasks[index].completed = !tasks[index].completed;
    saveAndRender();
};

// Delete a task
window.deleteTask = function(index) {
    tasks.splice(index, 1);
    saveAndRender();
};

// Initial render on page load
renderTasks();