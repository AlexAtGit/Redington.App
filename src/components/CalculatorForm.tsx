import React, { useState } from "react";
import { callCalculationApi } from "../services/apiService";
import { isValidNumber } from "../validation/inputValidation";

const functionOptions = ["CombinedWith", "Either"];

const CalculatorForm: React.FC = () => {
  const [probabilityA, setProbabilityA] = useState("");
  const [probabilityB, setProbabilityB] = useState("");
  const [functionName, setFunctionName] = useState(functionOptions[0]);
  const [result, setResult] = useState<string | number>("");
  const [error, setError] = useState("");

  const handleCalculate = async () => {
    setError("");
    setResult("");

    if (!isValidNumber(probabilityA) || !isValidNumber(probabilityB)) {
      setError("Please enter valid numbers.");
      return;
    }

    const payload = {
      probabilityA: Number(probabilityA),
      probabilityB: Number(probabilityB),
      functionName,
    };

    const response = await callCalculationApi(payload);

    if (!response) {
      setError("No response from server.");
      return;
    }

    switch (response.status) {
      case 200:
        setResult(response.data.result);
        break;
      case 400:
        setError("Bad request. Check input values.");
        break;
      case 500:
        setError("Server error. Please try again later.");
        break;
      default:
        setError("Unexpected error occurred.");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-xl shadow-md space-y-4">
      <h2 className="text-2xl font-bold text-center">API Calculator</h2>

      <div className="flex flex-col space-y-2">
        <input
          type="text"
          placeholder="Enter first number"
          value={probabilityA}
          onChange={(e) => setProbabilityA(e.target.value)}
          className="border p-2 rounded"
        />

        <input
          type="text"
          placeholder="Enter second number"
          value={probabilityB}
          onChange={(e) => setProbabilityB(e.target.value)}
          className="border p-2 rounded"
        />

        <select
          value={functionName}
          onChange={(e) => setFunctionName(e.target.value)}
          className="border p-2 rounded"
        >
          {functionOptions.map((fn) => (
            <option key={fn} value={fn}>
              {fn}
            </option>
          ))}
        </select>

        <button
          onClick={handleCalculate}
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Calculate
        </button>
      </div>

      {result !== "" && (
        <div className="mt-4 p-2 bg-green-100 rounded">
          <strong>Result:</strong> {result}
        </div>
      )}

      {error && (
        <div className="mt-4 p-2 bg-red-100 text-red-600 rounded">
          <strong>Error:</strong> {error}
        </div>
      )}
    </div>
  );
};

export default CalculatorForm;
