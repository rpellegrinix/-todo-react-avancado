import React from 'react';
import { useState, useContext } from 'react';
import { TodoContext } from '../context/TodoContext';

function TodoForm() {
  const [inputValue, setInputValue] = useState("");
  const { todos, setTodos } = useContext(TodoContext);

  function handleSubmit(event) {
    event.preventDefault();
    if (inputValue.trim() === "") {
      alert("Por favor, digite uma tarefa antes de adicionar.");
      return;
    }

    const newTodo = {texto: inputValue, completado: false};

    setTodos([...todos, newTodo]);
    setInputValue("");
  }

  return (
    <form className='todo-form' onSubmit={handleSubmit}>
      <input value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
      <button type='submit'>Adicionar</button>
    </form>
  );
}

export default TodoForm;