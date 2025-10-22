import React, { useState, useEffect } from "react";
import "./App.css";

type Unit = "Celsius" | "Fahrenheit" | "Kelvin";

function App() {
  const [value, setValue] = useState<number>(25);
  const [unit, setUnit] = useState<Unit>("Celsius");
  const [conversions, setConversions] = useState<string[]>([]);

  useEffect(() => {
    const results: string[] = [];

    if (unit === "Celsius") {
      const fahrenheit = (value * 9) / 5 + 32;
      const kelvin = value + 273.15;
      results.push(`Fahrenheit: ${fahrenheit.toFixed(2)} °F`);
      results.push(`Kelvin: ${kelvin.toFixed(2)} K`);
      results.push(`Celsius: ${value.toFixed(2)} °C`);
    } else if (unit === "Fahrenheit") {
      const celsius = ((value - 32) * 5) / 9;
      const kelvin = ((value - 32) * 5) / 9 + 273.15;
      results.push(`Celsius: ${celsius.toFixed(2)} °C`);
      results.push(`Kelvin: ${kelvin.toFixed(2)} K`);
      results.push(`Fahrenheit: ${value.toFixed(2)} °F`);
    } else if (unit === "Kelvin") {
      const celsius = value - 273.15;
      const fahrenheit = (value - 273.15) * (9 / 5) + 32;
      results.push(`Celsius: ${celsius.toFixed(2)} °C`);
      results.push(`Fahrenheit: ${fahrenheit.toFixed(2)} °F`);
      results.push(`Kelvin: ${value.toFixed(2)} K`);
    }

    setConversions(results);
  }, [value, unit]);

  return (
    <div className="container">
      <h1>Conversor de Temperatura 🌡️</h1>

      <div className="input-group">
        <label>Valor:</label>
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(parseFloat(e.target.value))}
        />

        <label>Unidad:</label>
        <select value={unit} onChange={(e) => setUnit(e.target.value as Unit)}>
          <option value="Celsius">Celsius</option>
          <option value="Fahrenheit">Fahrenheit</option>
          <option value="Kelvin">Kelvin</option>
        </select>
      </div>

      <h2>Resultados:</h2>
      <ul>
        {conversions.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
