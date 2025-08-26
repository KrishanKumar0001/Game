import React, { useState } from "react";

export default function GuessNumberGame() {
  const [target, setTarget] = useState(Math.floor(Math.random() * 20) + 1); // 1 to 20
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("Guess a number between 1 and 20!");
  const [attemptsLeft, setAttemptsLeft] = useState(5); // 5 attempts
  const [gameOver, setGameOver] = useState(false);

  const handleGuess = () => {
    if (gameOver || !guess) return;

    const num = parseInt(guess);
    if (isNaN(num) || num < 1 || num > 20) {
      setMessage("Please enter a valid number between 1 and 20.");
      return;
    }

    if (num === target) {
      setMessage(`🎉 Correct! The number was ${target}`);
      setGameOver(true);
    } else if (attemptsLeft - 1 === 0) {
      setMessage(`😢 Game Over! The number was ${target}`);
      setGameOver(true);
    } else if (num < target) {
      setMessage(`Too Low! Try again. Attempts left: ${attemptsLeft - 1}`);
      setAttemptsLeft(attemptsLeft - 1);
    } else {
      setMessage(`Too High! Try again. Attempts left: ${attemptsLeft - 1}`);
      setAttemptsLeft(attemptsLeft - 1);
    }
    setGuess("");
  };

  const resetGame = () => {
    setTarget(Math.floor(Math.random() * 20) + 1);
    setGuess("");
    setMessage("Guess a number between 1 and 20!");
    setAttemptsLeft(5);
    setGameOver(false);
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Arial, sans-serif",
        color: "white",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>
        🔢 Guess the Number!
      </h1>
      <p style={{ fontSize: "1.2rem", marginBottom: "20px" }}>{message}</p>
      {!gameOver && (
        <div style={{ display: "flex", gap: "10px" }}>
          <input
            type="number"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="Enter guess"
            style={{
              padding: "10px",
              fontSize: "1rem",
              borderRadius: "8px",
              border: "none",
              width: "150px",
              textAlign: "center",
            }}
          />
          <button
            onClick={handleGuess}
            style={{
              padding: "10px 20px",
              fontSize: "1rem",
              borderRadius: "8px",
              border: "none",
              background: "#ffcc00",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Guess
          </button>
        </div>
      )}
      {gameOver && (
        <button
          onClick={resetGame}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            fontSize: "1rem",
            borderRadius: "8px",
            border: "none",
            background: "#00c853",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          🔄 Play Again
        </button>
      )}
    </div>
  );
}
