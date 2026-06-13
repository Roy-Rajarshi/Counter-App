import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  function increaseCount() {
    setCount(count + 1);
  }

  function resetCount() {
    setCount(0);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600">
      <div className="w-80 rounded-2xl bg-white p-8 text-center shadow-2xl">
        <h1 className="mb-4 text-4xl font-bold text-gray-800">
          Counter App
        </h1>

        <p className="mb-8 text-6xl font-bold text-blue-600">
          {count}
        </p>

        <div className="flex justify-center gap-4">
          <button
            onClick={increaseCount}
            className="rounded-lg bg-green-500 px-6 py-3 text-lg font-semibold text-white transition hover:scale-105 hover:bg-green-600"
          >
            Increase
          </button>

          <button
            onClick={resetCount}
            className="rounded-lg bg-gray-500 px-6 py-3 text-lg font-semibold text-white transition hover:scale-105 hover:bg-gray-600"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;