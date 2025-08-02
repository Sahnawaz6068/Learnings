import React, { useState, useEffect } from "react";

const PingPongGame = () => {
  const [paddleX, setPaddleX] = useState(150);
  const [ballX, setBallX] = useState(160);
  const [ballY, setBallY] = useState(200);
  const [velocityX, setVelocityX] = useState(2);
  const [velocityY, setVelocityY] = useState(-2);
  const [isGameOver, setIsGameOver] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "ArrowLeft") {
        setPaddleX((prev) => Math.max(prev - 20, 0));
      } else if (e.code === "ArrowRight") {
        setPaddleX((prev) => Math.min(prev + 20, 300));
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    const interval = setInterval(() => {
      setBallX((prev) => prev + velocityX);
      setBallY((prev) => prev + velocityY);
    }, 20);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearInterval(interval);
    };
  }, [velocityX, velocityY]);

  useEffect(() => {
    if (ballX <= 0 || ballX >= 340) setVelocityX((v) => -v);
    if (ballY <= 0) setVelocityY((v) => -v);

    if (ballY >= 330) {
      // Check if ball is above paddle
      if (ballX >= paddleX && ballX <= paddleX + 100) {
        setVelocityY((v) => -v);
      } else {
        setIsGameOver(true);
      }
    }
  }, [ballX, ballY, paddleX]);

  const resetGame = () => {
    setPaddleX(150);
    setBallX(160);
    setBallY(200);
    setVelocityX(2);
    setVelocityY(-2);
    setIsGameOver(false);
  };

  return (
    <div className="relative w-[360px] h-[360px] bg-black border-4 border-blue-400 rounded overflow-hidden">
      {!isGameOver ? (
        <>
          <div
            className="absolute w-24 h-3 bg-green-500 bottom-0"
            style={{ left: `${paddleX}px` }}
          ></div>
          <div
            className="absolute w-5 h-5 bg-white rounded-full"
            style={{ top: `${ballY}px`, left: `${ballX}px` }}
          ></div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center h-full text-white">
          <h1 className="text-2xl font-bold mb-4">Game Over 😢</h1>
          <button
            onClick={resetGame}
            className="bg-green-500 px-6 py-2 rounded-md text-lg hover:bg-green-600"
          >
            Restart
          </button>
        </div>
      )}
    </div>
  );
};

export default PingPongGame;
