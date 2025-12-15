import React, { createContext, useContext, useState, useEffect } from "react";

const TodoContext = createContext();
export const useTodo = () => useContext(TodoContext);

const LS_TODOS = "bb_todos";

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState(() => 
    JSON.parse(localStorage.getItem(LS_TODOS)) || []
  );

  useEffect(() => {
    localStorage.setItem(LS_TODOS, JSON.stringify(todos));
  }, [todos]);

  // Create
  const addTodo = (userId, text, category = "general") => {
    const newTodo = {
      id: Date.now(),
      userId,
      text,
      category,
      completed: false,
      createdAt: new Date().toISOString(),
      priority: "medium"
    };
    setTodos(prev => [newTodo, ...prev]);
    return newTodo;
  };

  // Read
  const getUserTodos = (userId) => {
    return todos.filter(todo => todo.userId === userId);
  };

  // Update
  const updateTodo = (id, updates) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, ...updates } : todo
    ));
  };

  const toggleTodo = (id) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // Delete
  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  return (
    <TodoContext.Provider value={{
      todos,
      addTodo,
      getUserTodos,
      updateTodo,
      toggleTodo,
      deleteTodo
    }}>
      {children}
    </TodoContext.Provider>
  );
}