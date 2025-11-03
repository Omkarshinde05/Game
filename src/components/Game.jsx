import React, { useState, useEffect } from "react";
import Confetti from "react-confetti";

export default function Game() {
  const [userScore, setUserScore] = useState(0);
  const [compScore, setCompScore] = useState(0);
  const [message, setMessage] = useState("Play Your Move");
  const [msgColor, setMsgColor] = useState("bg-gray-700");
  const [showConfetti, setShowConfetti] = useState(false);

  const choices = ["rock", "paper", "scissors"];

  const genComputerChoice = () => {
    const randIdx = Math.floor(Math.random() * 3);
    return choices[randIdx];
  };

  const drawGame = () => {
    setMessage("It's a Draw! Try Again 🎯");
    setMsgColor("bg-gray-600");
  };

  const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
      setUserScore((prev) => prev + 1);
      setMessage(`🎉 You Win! ${userChoice} beats ${compChoice}`);
      setMsgColor("bg-green-600 animate-pulse");
      setShowConfetti(true); // trigger celebration

      // Stop confetti after 3 seconds
      setTimeout(() => setShowConfetti(false), 3000);
    } else {
      setCompScore((prev) => prev + 1);
      setMessage(`💀 You Lose! ${compChoice} beats ${userChoice}`);
      setMsgColor("bg-red-600 animate-pulse");
    }

    // Remove pulse animation after a moment
    setTimeout(() => {
      setMsgColor((prev) => prev.replace("animate-pulse", ""));
    }, 800);
  };

  const playGame = (userChoice) => {
    const compChoice = genComputerChoice();
    if (userChoice === compChoice) drawGame();
    else {
      let userWin = true;
      if (userChoice === "rock") userWin = compChoice !== "paper";
      else if (userChoice === "paper") userWin = compChoice !== "scissors";
      else userWin = compChoice !== "rock";
      showWinner(userWin, userChoice, compChoice);
    }
  };

  // Responsive confetti dimensions
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () =>
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-tr from-indigo-900 via-blue-700 to-cyan-500 text-white overflow-hidden">
      {/* 🎊 Confetti Celebration */}
      {showConfetti && (
        <Confetti width={windowSize.width} height={windowSize.height} recycle={false} />
      )}

      {/* Decorative Animated Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.15),_transparent_70%)] pointer-events-none blur-3xl"></div>
      <div className="absolute w-64 h-64 bg-fuchsia-500/30 rounded-full blur-3xl animate-pulse top-10 left-10 pointer-events-none"></div>
      <div className="absolute w-80 h-80 bg-cyan-400/20 rounded-full blur-3xl animate-pulse bottom-10 right-10 pointer-events-none"></div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-5xl px-4">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-10 text-yellow-300 drop-shadow-xl text-center tracking-wide">
          Rock • Paper • Scissors
        </h1>

        {/* Choices */}
        <div className="flex flex-wrap justify-center gap-8 sm:gap-10 mb-12">
          {[
            { id: "rock", src: "/game photo 2.jpg", label: "Rock" },
            { id: "paper", src: "/game photo 3.jpg", label: "Paper" },
            { id: "scissors", src: "/game photo 1.jpg", label: "Scissors" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => playGame(item.id)}
              className="flex flex-col items-center group focus:outline-none"
            >
              <div className="rounded-full p-2 sm:p-3 bg-white/20 backdrop-blur-sm border border-white/30 transition-all duration-300 hover:scale-110 hover:rotate-3 hover:bg-white/30 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                <img
                  src={item.src}
                  alt={item.label}
                  className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-cover rounded-full border-4 border-transparent group-hover:border-yellow-400 transition-all duration-300"
                />
              </div>
              <span className="mt-3 text-base sm:text-lg font-semibold text-yellow-200 group-hover:text-yellow-300 transition">
                {item.label}
              </span>
            </button>
          ))}
        </div>

        {/* Scoreboard */}
        <div className="flex flex-wrap justify-center gap-12 sm:gap-16 mb-10 text-center">
          <div className="bg-white/10 backdrop-blur-lg px-6 sm:px-8 py-4 sm:py-6 rounded-2xl shadow-lg border border-white/20">
            <p className="text-5xl sm:text-6xl font-extrabold text-green-400 drop-shadow-md">
              {userScore}
            </p>
            <p className="text-lg font-semibold text-white/80 mt-2">You</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg px-6 sm:px-8 py-4 sm:py-6 rounded-2xl shadow-lg border border-white/20">
            <p className="text-5xl sm:text-6xl font-extrabold text-red-400 drop-shadow-md">
              {compScore}
            </p>
            <p className="text-lg font-semibold text-white/80 mt-2">Comp</p>
          </div>
        </div>

        {/* Message */}
        <div
          className={`px-6 sm:px-8 py-3 sm:py-4 rounded-2xl text-lg sm:text-xl font-semibold shadow-lg border border-white/20 ${msgColor} transition-all duration-500 text-center`}
        >
          {message}
        </div>

        {/* Reset Button */}
        <button
          type="button"
          onClick={() => {
            setUserScore(0);
            setCompScore(0);
            setMessage("Play Your Move");
            setMsgColor("bg-gray-700");
          }}
          className="mt-8 bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 px-8 py-3 rounded-xl text-lg font-semibold hover:scale-105 active:scale-95 hover:brightness-110 transition-all shadow-[0_0_15px_rgba(249,115,22,0.5)]"
        >
          🔄 Reset Game
        </button>

        <p className="mt-6 text-sm text-white/70 italic">
          Tip: Tap a choice to play — best of luck! 💫
        </p>
      </div>
    </div>
  );
}
