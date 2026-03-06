import { useState } from "react";

type TodoItem = {
  text: string;
  completed: boolean;
};

export default function TodoList() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState<TodoItem[]>([]);

  const addTodo = () => {
    const t = input.trim();
    if (!t) return;
    setTodos([...todos, { text: t, completed: false }]);
    setInput("");
  };

  const remove = (idx: number) => setTodos(todos.filter((_, i) => i !== idx));
  
  const toggleComplete = (idx: number) => {
    const newTodos = [...todos];
    newTodos[idx].completed = !newTodos[idx].completed;
    setTodos(newTodos);
  };
  
  const clearCompleted = () => setTodos(todos.filter(t => !t.completed));

  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 420, padding: "1rem", border: "1px solid #ccc", borderRadius: "8px" }}>
      <h3 style={{ margin: "0 0 8px 0" }}>Task Manager ({completedCount}/{todos.length} done)</h3>
      
      <div style={{ display: "flex", gap: 8 }}>
        <input
          aria-label="New todo"
          value={input}
          placeholder="What needs to be done?"
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
          style={{ flexGrow: 1, padding: "0.5rem" }}
        />
        <button onClick={addTodo} style={{ padding: "0.5rem 1rem", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Add</button>
      </div>
      
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {todos.map((t, i) => (
          <li key={i} style={{ 
            display: "flex", 
            gap: 8, 
            alignItems: "center", 
            padding: "8px", 
            backgroundColor: i % 2 === 0 ? "#f9f9f9" : "transparent",
            borderRadius: "4px"
          }}>
            <input 
              type="checkbox" 
              checked={t.completed} 
              onChange={() => toggleComplete(i)}
              style={{ cursor: "pointer" }}
            />
            <span style={{ 
              flexGrow: 1, 
              textDecoration: t.completed ? "line-through" : "none",
              color: t.completed ? "#888" : "inherit"
            }}>
              {t.text}
            </span>
            <button 
              onClick={() => remove(i)} 
              aria-label={`Remove ${t.text}`}
              style={{ border: "none", background: "transparent", color: "#f44336", cursor: "pointer", fontWeight: "bold" }}
            >
              ✕
            </button>
          </li>
        ))}
        {todos.length === 0 && <li style={{ textAlign: "center", color: "#888", fontStyle: "italic", padding: "1rem 0" }}>No tasks yet. Add one above!</li>}
      </ul>
      
      {completedCount > 0 && (
        <button 
          onClick={clearCompleted}
          style={{ marginTop: "8px", padding: "0.5rem", backgroundColor: "#f44336", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", alignSelf: "flex-end" }}
        >
          Clear Completed Tasks
        </button>
      )}
    </div>
  );
}
