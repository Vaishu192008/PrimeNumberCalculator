
import React, { useState } from "react";
import "./App.css";

function App() {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const calculatePrimes = async () => {
    setError("");
    setResult(null);

    if (start === "" || end === "") {
      setError("Please enter both numbers.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "https://primenumbercalculator.onrender.com/primes",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            start: Number(start),
            end: Number(end)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Something went wrong.");
      } else {
        setResult(data);
      }
    } catch (err) {
      setError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>Prime Number Calculator</h1>
      <p>Find all prime numbers between two numbers.</p>

      <div className="calculator">
        <label>Start Number</label>
        <input
          type="number"
          value={start}
          onChange={(e) => setStart(e.target.value)}
          placeholder="Enter starting number"
        />

        <label>End Number</label>
        <input
          type="number"
          value={end}
          onChange={(e) => setEnd(e.target.value)}
          placeholder="Enter ending number"
        />

        <button onClick={calculatePrimes} disabled={loading}>
          {loading ? "Calculating..." : "Calculate Primes"}
        </button>

        {error && <p className="error">{error}</p>}

        {result && (
          <div className="result">
            <h2>Results</h2>
            <p>
              Prime Numbers: {result.primeNumbers.join(", ")}
            </p>
            <p>Total Primes: {result.count}</p>

            <h3>JSON Response</h3>
            <pre>{JSON.stringify(result, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
