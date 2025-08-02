import React, { useState, useEffect } from "react";

const CatchGame = () => {
  const [playerX, setPlayerX] = useState(150);
  const [ballX, setBallX] = useState(150);
  const [ballY, setBallY] = useState(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "ArrowLeft") {
        setPlayerX((prev) => Math.max(prev - 20, 0));
      } else if (e.code === "ArrowRight") {
        setPlayerX((prev) => Math.min(prev + 20, 300));
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    const interval = setInterval(() => {
      setBallY((prevY) => prevY + 5);
    }, 50);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (ballY > 280) {
      if (Math.abs(playerX - ballX) < 50) {
        setScore((prev) => prev + 1);
      }
      // Reset ball
      setBallX(Math.random() * 300);
      setBallY(0);
    }
  }, [ballY, playerX, ballX]);

  return (
    <div className="relative w-[350px] h-[350px] bg-blue-100 border-2 border-blue-400 rounded overflow-hidden">
      <div
        className="absolute bottom-0 w-16 h-4 bg-green-500 rounded"
        style={{ left: `${playerX}px` }}
      ></div>

      <div
        className="absolute w-6 h-6 bg-red-500 rounded-full"
        style={{ top: `${ballY}px`, left: `${ballX}px` }}
      ></div>

      <div className="absolute top-2 left-2 font-bold text-xl">
        Score: {score}
      </div>
    </div>
  );
};

export default CatchGame;
