const input = document.querySelector('#todo-input');
const clearBtn = document.querySelector('#clearBtn');
const addBtn = document.querySelector('#addBtn');
const todoList = document.querySelector('#todo-list');
const deleteAllBtn = document.querySelector('#deleteAllBtn');
const searchInput = document.querySelector('#searchInput');
const todoCount = document.querySelector('#todoCount');
const themeToggle = document.querySelector('#themeToggle');

let editTodo = null;

/* ------------------------------
   Theme
------------------------------ */

function loadTheme() {
    const theme = localStorage.getItem('theme');

    if (theme === 'light') {
        document.body.classList.add('light');
        themeToggle.innerHTML =
            '<i class="fa-solid fa-sun"></i>';
    }
}

themeToggle.addEventListener('click', () => {

    document.body.classList.toggle('light');

    if (document.body.classList.contains('light')) {

        localStorage.setItem('theme', 'light');

        themeToggle.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    } else {

        localStorage.setItem('theme', 'dark');

        themeToggle.innerHTML =
            '<i class="fa-solid fa-moon"></i>';
    }

});

/* ------------------------------
   Counter
------------------------------ */

function updateTodoCount() {

    todoCount.textContent =
        `Total Tasks: ${todoList.children.length}`;
}

/* ------------------------------
   Local Storage
------------------------------ */

function saveTodos() {

    const todos = [];

    document.querySelectorAll('#todo-list li').forEach(li => {

        todos.push({
            text: li.querySelector('.todo-text').textContent,
            completed:
                li.querySelector('.completeTodo').checked
        });

    });

    localStorage.setItem(
        'todos',
        JSON.stringify(todos)
    );
}

function createTodo(text, completed = false) {

    const li = document.createElement('li');

    li.innerHTML = `
        <div class="todo-left">

            <input
                type="checkbox"
                class="completeTodo"
                ${completed ? 'checked' : ''}
            >

            <span class="todo-text ${
                completed ? 'completed' : ''
            }">
                ${text}
            </span>

        </div>

        <div class="actions">

            <i
                class="fa-regular fa-pen-to-square editBtn"
            ></i>

            <button class="deleteBtn">
                &times;
            </button>

        </div>
    `;

    todoList.appendChild(li);

    updateTodoCount();
    saveTodos();
}

function loadTodos() {

    const todos =
        JSON.parse(localStorage.getItem('todos')) || [];

    todos.forEach(todo => {
        createTodo(todo.text, todo.completed);
    });
}

/* ------------------------------
   Add / Update Todo
------------------------------ */

addBtn.addEventListener('click', () => {

    const value = input.value.trim();

    if (value === '') {

        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Todo input cannot be empty!'
        });

        return;
    }

    // Update Mode
    if (editTodo) {

        editTodo.textContent = value;

        editTodo = null;

        addBtn.innerHTML =
            'Add Task <i class="fa-solid fa-plus"></i>';

        input.value = '';

        saveTodos();

        return;
    }

    createTodo(value);

    input.value = '';
});

/* ------------------------------
   Clear Input
------------------------------ */

clearBtn.addEventListener('click', () => {
    input.value = '';
});

/* ------------------------------
   Todo Events
------------------------------ */

todoList.addEventListener('click', (e) => {

    // Delete Todo
    if (e.target.classList.contains('deleteBtn')) {

        Swal.fire({
            title: 'Delete Task?',
            text: 'This action cannot be undone.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Delete'
        }).then(result => {

            if (result.isConfirmed) {

                e.target.closest('li').remove();

                updateTodoCount();
                saveTodos();

                Swal.fire(
                    'Deleted!',
                    'Task removed successfully.',
                    'success'
                );
            }

        });
    }

    // Edit Todo
    if (e.target.classList.contains('editBtn')) {

        const li = e.target.closest('li');

        const todoText =
            li.querySelector('.todo-text');

        input.value = todoText.textContent;

        editTodo = todoText;

        addBtn.innerHTML =
            'Update Task <i class="fa-solid fa-pen"></i>';

        input.focus();
    }
});

/* ------------------------------
   Complete Todo
------------------------------ */

todoList.addEventListener('change', (e) => {

    if (e.target.classList.contains('completeTodo')) {

        const todoText =
            e.target.closest('li')
            .querySelector('.todo-text');

        todoText.classList.toggle('completed');

        saveTodos();
    }

});

/* ------------------------------
   Search Todo
------------------------------ */

searchInput.addEventListener('keyup', () => {

    const value =
        searchInput.value.toLowerCase();

    document
        .querySelectorAll('#todo-list li')
        .forEach(li => {

            const text =
                li.querySelector('.todo-text')
                .textContent
                .toLowerCase();

            li.style.display =
                text.includes(value)
                    ? 'flex'
                    : 'none';
        });

});

/* ------------------------------
   Delete All
------------------------------ */

deleteAllBtn.addEventListener('click', () => {

    if (todoList.children.length === 0) {

        Swal.fire({
            icon: 'info',
            title: 'No Todos',
            text: 'There are no todos to delete.'
        });

        return;
    }

    Swal.fire({
        title: 'Delete All Tasks?',
        text: 'All tasks will be removed.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Delete All'
    }).then(result => {

        if (result.isConfirmed) {

            todoList.innerHTML = '';

            updateTodoCount();

            localStorage.removeItem('todos');

            Swal.fire(
                'Deleted!',
                'All tasks removed.',
                'success'
            );
        }

    });

});

/* ------------------------------
   Init
------------------------------ */

loadTheme();
loadTodos();
updateTodoCount();