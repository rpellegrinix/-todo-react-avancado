import React, { useState, useContext } from 'react';
import TodoForm from './components/TodoForm'
import TodoFilters from './components/TodoFilters'
import TodoItem from './components/TodoItem'
import { TodoProvider, TodoContext } from './context/TodoContext';
import './App.css';
import './responsividade.css';

function AppContent() {
  const [filter, setFilter] = useState("all");
  const { todos } = useContext(TodoContext);


  const filteredTodos = todos.filter(todo => {
    if (filter === "all") return true;
    if (filter === "completed") return todo.completado;
    if (filter === "pending") return !todo.completado;
  });

  return (
    <div className='App'>
      <div className='header-box'>
      <h1>Todo List App</h1>
      <TodoForm />
    </div>  
      <TodoFilters filter={filter} setFilter={setFilter} />
      {filteredTodos.map((todo, index) => (
        <TodoItem key={index} todo={todo} />
      ))}
    </div>
  );
}

function App() {
  return (
    <TodoProvider>
      <AppContent />
    </TodoProvider>
  );
}

export default App
