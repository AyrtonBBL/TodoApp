const urlAPI = "http://localhost:3000/api/todos"; // Ca c L'URL de mon API

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

// Fonction pour récupérer et afficher les tâches (GET)
function fetchTodos() {
    fetch(urlAPI) 
        .then(response => response.json()) 
        .then(data => {
            todoList.innerHTML = ''; 
            data.forEach(todo => {
                const li = document.createElement('li');
                li.textContent = todo.task + (todo.done ? " (Fait)" : "");
                
                // Bouton pour valider (PUT)
                const validerBtn = document.createElement('button');
                validerBtn.textContent = "✔";
                validerBtn.onclick = () => updateTodo(todo.id, !todo.done);

                // Bouton pour supprimer (DELETE)
                const deleteBtn = document.createElement('button');
                deleteBtn.textContent = "❌";
                deleteBtn.onclick = () => deleteTodo(todo.id);

                li.appendChild(validerBtn);
                li.appendChild(deleteBtn);
                todoList.appendChild(li);
            });
        })
        .catch(err => console.error('Erreur:', err)); 
}

// Fonction pour ajouter une tâche (POST)
function addTodo() {
    const taskText = taskInput.value;
    if (!taskText) return; 

    fetch(urlAPI, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task: taskText })
    })
    .then(() => {
        taskInput.value = ''; 
        fetchTodos(); 
    });
}

// Fonction pour modifier une tâche (PUT)
function updateTodo(id, isDone) {
    fetch(`${urlAPI}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ done: isDone })
    })
    .then(() => fetchTodos());
}

// Fonction pour supprimer une tâche (DELETE)
function deleteTodo(id) {
    fetch(`${urlAPI}/${id}`, {
        method: 'DELETE'
    })
    .then(() => fetchTodos());
}

addBtn.addEventListener('click', addTodo);

fetchTodos();