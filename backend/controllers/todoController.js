const fs = require('fs');
const path = require('path');
const dataPath = path.join(__dirname, '../data.json');

const readData = () => {
    const data = fs.readFileSync(dataPath);
    return JSON.parse(data);
};

const writeData = (data) => {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
};

// GET : Récupérer toutes les tâches
const getTodos = (req, res) => {
    const todos = readData();
    res.status(200).json(todos); 
};

// POST : Créer une tâche
const createTodo = (req, res) => {
    const todos = readData();
    const newTodo = {
        id: Date.now(), 
        task: req.body.task, 
        done: false
    };
    todos.push(newTodo);
    writeData(todos);
    res.status(201).json(newTodo);
};

// PUT : Modifier une tâche
const updateTodo = (req, res) => {
    const todos = readData();
    const id = parseInt(req.params.id); 
    const index = todos.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Tâche non trouvée" }); // LAAAAAAAAAAAAAAAA Gestion d'erreur 
    }

    todos[index].done = req.body.done;
    writeData(todos);
    res.status(200).json(todos[index]);
};

// DELETE : pour supprimer une tâche
const deleteTodo = (req, res) => {
    let todos = readData();
    const id = parseInt(req.params.id);
    
    const filteredTodos = todos.filter(t => t.id !== id);
    if (todos.length === filteredTodos.length) {
        return res.status(404).json({ message: "Tâche non trouvée" });
    }

    writeData(filteredTodos);
    res.status(200).json({ message: "Tâche supprimée" });
};

module.exports = { getTodos, createTodo, updateTodo, deleteTodo };