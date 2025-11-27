import { useState } from "react";
import { useTodo } from "./hooks/useTodo";
import { CountdownTimer } from "./CountdownTimer";

export default function App() {
  const [count, setCount] = useState(1);

  const { todo, loading, error } = useTodo(count, { staleTime: 8000 });

  return (
    <div className="h-screen w-full bg-black flex justify-center items-center text-white px-4">
      <div className="max-w-md h-[50vh] w-full bg-zinc-900/80 backdrop-blur-xl rounded-xl p-6 border border-zinc-700 shadow-2xl">
        
        <h2 className="text-3xl font-bold mb-6 text-center tracking-wide">
          Cached Custom Hook + UseEffect
        </h2>

        {/* Counter */}
        <div className="mb-8 text-center">
          <p className="text-lg mb-3">
            Todo ID:{" "}
            <span className="px-3 py-1 bg-blue-600/30 border border-blue-500 rounded-full text-blue-300">
              {count}
            </span>
          </p>

          <div className="flex gap-4 justify-center">
            <button
              onClick={() => setCount((c) => Math.max(1, c - 1))}
              className="px-5 py-2 bg-zinc-700 rounded-lg hover:bg-zinc-600 transition"
            >
              Prev
            </button>

            <button
              onClick={() => setCount((c) => c + 1)}
              className="px-5 py-2 bg-blue-600 rounded-lg hover:bg-blue-500 transition"
            >
              Next
            </button>
          </div>
        </div>

        <div className="h-px w-full bg-zinc-700 my-6" />

        <h3 className="text-xl font-semibold mb-4">Fetched Todo (Cached)</h3>

        {loading && <p className="text-zinc-400 animate-pulse">Loading...</p>}
        {error && <p className="text-red-400">Error: {error}</p>}

        {todo && !loading && (
          <div className="p-4 bg-zinc-800 rounded-lg border border-zinc-700 shadow-md transition-all">
            <p className="font-medium text-white mb-2">
              <span className="text-zinc-400">ID:</span> {todo.id}
            </p>
            <p className="text-zinc-300">{todo.title}</p>
          </div>
        )}
      </div>

      <div>
        <CountdownTimer/>
      </div>
    </div>
  );
}
