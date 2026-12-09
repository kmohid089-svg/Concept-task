
import { useState } from "react";

function App() {

  const [marks, setMarks] = useState(0);
  const [showDetails, setShowDetails] = useState(false);

  // Increase Marks
  function handleIncrease() {
    if (marks < 100) {
      setMarks(marks + 10);
    } else {
      alert("Maximum marks reached!");
    }
  }

  // Decrease Marks
  function handleDecrease() {
    if (marks > 0) {
      setMarks(marks - 10);
    } else {
      alert("Marks cannot be less than 0!");
    }
  }

  // Reset Marks
  function handleReset() {
    setMarks(0);
  }

  // Show / Hide Details
  function handleToggle() {
    setShowDetails(!showDetails);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-center mb-8">
        Student Marks Dashboard
      </h1>

      <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-md text-center">

        <h2 className="text-xl font-bold mb-5">
          Student Marks
        </h2>

        <p className="text-5xl font-bold text-blue-600 mb-6">
          {marks}
        </p>

        <div className="flex justify-center gap-3">

          <button
            onClick={handleDecrease}
            className="bg-red-500 text-white px-6 py-2 rounded-lg"
          >
            -
          </button>

          <button
            onClick={handleIncrease}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            +
          </button>

        </div>

        <button
          onClick={handleReset}
          className="mt-5 text-gray-500"
        >
          Reset
        </button>

        <div className="mt-6">

          <button
            onClick={handleToggle}
            className="bg-green-600 text-white px-6 py-2 rounded-lg"
          >
            {showDetails ? "Hide Details" : "Show Details"}
          </button>

          {showDetails && (
            <div className="mt-5 bg-green-50 p-4 rounded-lg">

              <h3 className="font-bold text-green-700">
                Student Information
              </h3>

              <p className="mt-2 text-gray-600">
                Name: Mohid
              </p>

              <p className="text-gray-600">
                Total Marks: 100
              </p>

              <p className="text-gray-600">
                Obtained Marks: {marks}
              </p>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default App;
