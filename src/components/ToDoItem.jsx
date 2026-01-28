import { useEffect, useState } from "react";

function TodoItem() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch Todo items");
        }

        const data = await response.json();
        setTodos(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, []);

  if (loading) {
    return (
      <div>
        <h2>To Do Items List</h2>
        <p>Loading Todo Items list...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h2>To Do Items List</h2>
        <p>Error: {error}</p>
      </div>
    );
  }

  return (
    <div>
      <h2>To Do Items List</h2>
      <p>This component fetches all items when it first loads.</p>

      {todos.map((todo) => (
        <div key={todo.id} style={{ borderBottom: "1px solid #ccc", marginBottom: "8px" }}>
          <h3>ID: {todo.id}</h3>
          <p>Title: {todo.title}</p>
        </div>
      ))}

      <p>Total Todo Items: {todos.length}</p>
    </div>
  );
}

export default TodoItem;
