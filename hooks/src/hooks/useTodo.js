import { useEffect, useState } from "react";
import { getTodoById } from "../api/todos";
import { getCache, setCache } from "./cache";

export function useTodo(todoId, options = {}) {
  const { staleTime = 5000 } = options; // cache TTL (default 5 seconds)

  const [todo, setTodo] = useState(() => getCache(todoId));
  const [loading, setLoading] = useState(!getCache(todoId));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!todoId) return;

    const cached = getCache(todoId);

    if (cached) {
      setTodo(cached);
      setLoading(false);
      return; 
    }

    const controller = new AbortController();

    async function fetchTodo() {
      try {
        setLoading(true);
        setError(null);

        const data = await getTodoById(todoId, controller.signal);

        setTodo(data);
        setCache(todoId, data, staleTime);

      } catch (err) {
        if (err.name === "CanceledError" || err.name === "AbortError") return;
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTodo();
    return () => controller.abort();
  }, [todoId, staleTime]);

  return { todo, loading, error };
}
