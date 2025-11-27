export async function fetchTodoById(id, signal) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
    signal,
  });

  if (!res.ok) throw new Error("Failed to fetch todo");

  return res.json();
}
