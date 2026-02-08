import { useState } from "react";

export default function RelationshipQuiz() {
  const [qIndex, setQIndex] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);

  const questions = [
    {
      q: "Where did we have our first date?",
      options: ["Park", "Café", "Beach"],
      correct: 1,
    },
    {
      q: "What is my favorite color?",
      options: ["Blue", "Red", "Green"],
      correct: 0,
    },
    {
      q: "Our song is?",
      options: ["Perfect - Ed Sheeran", "Something else"],
      correct: 0,
    },
  ];

  const handleAnswer = (idx) => {
    const correct = questions[qIndex].correct;
    setIsCorrect(idx === correct);
    setAnswered(true);
    setTimeout(() => {
      if (qIndex < questions.length - 1) {
        setQIndex(qIndex + 1);
        setAnswered(false);
        setIsCorrect(null);
      } else {
        launchConfetti();
        setQIndex(-1);
      }
    }, 1200);
  };
  const launchConfetti = () => {
    for (let i = 0; i < 60; i++) {
      const c = document.createElement("div");
      c.className = "confetti";
      c.style.left = Math.random() * 100 + "vw";
      c.style.background = `hsl(${Math.random() * 360}, 100%, 60%)`;
      c.style.animationDuration = Math.random() * 2 + 2 + "s";
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 5000);
    }
  };
  if (qIndex === -1) {
    return (
      <div className="quiz-end">
        <h1>Will You Marry?</h1>
        <p>you know our story so well ❤️ </p>
        <button className="yes-btn" onClick={() => alert("She said yes 💍 ")}>
          Say YES!
        </button>
      </div>
    );
  }
  return (
    <div className="quiz-page">
      <h1>Prove you know our love</h1>
      <div
        className="progress"
        style={{ width: `${((qIndex + 1) / questions.length) * 100}%` }}
      ></div>
      <p className="question">{questions[qIndex].q}</p>
      <div className="options">
        {questions[qIndex].options.map((opt, i) => (
          <button key={i} onClick={() => handleAnswer(i)} disabled={answered}>
            {opt}
          </button>
        ))}
      </div>
      {answered && (
        <p className={isCorrect ? "correct" : "wrong"}>
          {isCorrect ? "Perfect 💓 " : "Close, but i still love you"}
        </p>
      )}
    </div>
  );
}
