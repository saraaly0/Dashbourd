
let tasks = [];
const list = document.getElementById('taskList');


function addTask() {
    const input = document.getElementById('taskInput');
    if (input.value.trim() === "") return; // منع إضافة مهام فارغة

    const task = {
        id: Date.now(), 
        text: input.value
    };

    tasks.push(task);
    input.value = ''; 
    renderTasks();
}

function renderTasks() {
    list.innerHTML = ''; 
    
    tasks.forEach(task => {
        const div = document.createElement('div');
        div.className = 'task-item'; 
        div.innerHTML = `
            <span>${task.text}</span>
            <div>
                <button onclick="editTask(${task.id}, prompt('Edit task:', '${task.text}'))">Edit</button>
                <button onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;
        list.appendChild(div);
    });
}


function editTask(id, newText) {
    if (newText === null || newText.trim() === "") return; 

    tasks = tasks.map(task => 
        task.id === id ? { ...task, text: newText } : task
    );
    
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}