


// 1. Select DOM elements
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

// 2. Function to add a new task
function addTask() {
    const taskContent = taskInput.value.trim();

    // Prevent adding empty tasks
    if (taskContent === '') {
        alert('Please enter a valid task!');
        return;
    }

    // Create the list item element (li)
    const li = document.createElement('li');

    // Create a span to hold the task text (makes it easy to click to complete)
    const taskSpan = document.createElement('span');
    taskSpan.classList.add('task-text');
    taskSpan.innerText = taskContent;
    li.appendChild(taskSpan);

    // Create the delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.innerText = 'Delete';
    li.appendChild(deleteBtn);

    // 3. Event Listener: Toggle complete status
    taskSpan.addEventListener('click', function() {
        li.classList.toggle('completed');
    });

    // 4. Event Listener: Delete task
    deleteBtn.addEventListener('click', function() {
        taskList.removeChild(li);
    });

    // Append the newly created task to the list
    taskList.appendChild(li);

    // Clear input field and refocus
    taskInput.value = '';
    taskInput.focus();
}

// 5. Event listener for the Add button click
addBtn.addEventListener('click', addTask);

// 6. Optional: Allow pressing "Enter" to add a task
taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});