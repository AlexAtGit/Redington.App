import React from "react";
import CalculatorForm from "./components/CalculatorForm";

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <CalculatorForm />
    </div>
  );
};

export default App;
