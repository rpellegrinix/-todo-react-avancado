import { createContext, useState, useEffect, Children } from "react";

const TodoContext = createContext();

function TodoProvider({ children }) {
  const [todos, setTodos] = useState([]); 

  return <TodoContext.Provider value={{todos, setTodos}}>
    {children}
  </TodoContext.Provider> 
}

export { TodoProvider, TodoContext };