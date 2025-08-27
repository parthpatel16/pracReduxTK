import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="flex items-center justify-center h-screen bg-gray-900">
        <div className="">
          <h1 className="text-white text-3xl font-bold mb-15">
            Let's practice Redux Toolkit today
          </h1>

          <input
            type="text"
            placeholder="Enter Something"
            className="text-white border-white p-2 mr-2"
          />
          <button className="bg-gray-500 font-bold p-2 rounded ml-3">
            Submit
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
