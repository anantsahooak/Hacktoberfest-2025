import React, { useState } from "react";

export default function FindHighest() {
  const [numbers, setNumbers] = useState([12, 45, 67, 23, 89, 34]);
  const [inputValue, setInputValue] = useState("");
  const [highest, setHighest] = useState(null);

  function findHighestNumber(arr) {
    if (arr.length === 0) return null;
    return Math.max(...arr);
  }

  function handleFindHighest() {
    const result = findHighestNumber(numbers);
    setHighest(result);
  }

  function handleAddNumber() {
    const num = parseFloat(inputValue);
    if (!isNaN(num)) {
      setNumbers([...numbers, num]);
      setInputValue("");
    }
  }

  return (
    <div style={styles.container}>
      <h2>Find Highest Number in Array</h2>

      <div style={styles.inputSection}>
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter a number"
          style={styles.input}
        />
        <button onClick={handleAddNumber} style={styles.btn}>
          Add
        </button>
      </div>

      <div style={styles.arrayBox}>
        <strong>Array:</strong> [{numbers.join(", ")}]
      </div>

      <button onClick={handleFindHighest} style={styles.btn}>
        Find Highest
      </button>

      {highest !== null && (
        <div style={styles.resultBox}>
          Highest Number: <strong>{highest}</strong>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: 600, margin: "40px auto", fontFamily: "Arial", textAlign: "center" },
  inputSection: { marginBottom: 20 },
  input: { padding: "8px 10px", borderRadius: 6, border: "1px solid #ccc", width: 200, marginRight: 10 },
  btn: { padding: "8px 12px", borderRadius: 6, border: "none", background: "#0369a1", color: "white", cursor: "pointer" },
  arrayBox: { marginTop: 20, fontSize: 16 },
  resultBox: { marginTop: 20, fontSize: 18, color: "#0a6847", fontWeight: 600 },
};
