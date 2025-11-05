import React from 'react';
import { useContext } from 'react';
import { TodoContext } from '../context/TodoContext';

function TodoItem ({ todo }) {
  const { todos, setTodos } = useContext(TodoContext);

  function toggleComplete() {
    const updatedTodos = todos.map(t => {
      if (t === todo) {
        return { ...t, completado: !t.completado };
      } else {
        return t;
      }
    });

      setTodos(updatedTodos);
  }

  function removeTodo() {
    const updatedTodos = todos.filter(t => t !== todo);
    setTodos(updatedTodos);
  }

  return (
  <div className='todo-item'>
    <p>{todo.texto}</p>
    <button className='button-concluir' onClick={toggleComplete}>Concluir</button>
    <button className='button-remover' onClick={removeTodo}>Remover</button>
  </div>
  );
}

export default TodoItem;