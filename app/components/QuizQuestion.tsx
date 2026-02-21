"use client";

interface Answer {
  text: string;
  emoji: string;
  personality: string;
}

interface Props {
  question: string;
  answers: Answer[];
  onAnswer: (personality: string) => void;
  questionIndex: number;
  totalQuestions: number;
  selectedAnswer: string | null;
  isAnimating: boolean;
}

export default function QuizQuestion({
  question,
  answers,
  onAnswer,
  questionIndex,
  totalQuestions,
  selectedAnswer,
  isAnimating,
}: Props) {
  const progressPercent = (questionIndex / totalQuestions) * 100;

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: "#FFF8F0" }}
    >
      <div className="w-full max-w-xl animate-slide-in">
        {/* Header */}
        <div className="text-center mb-6">
          <p className="text-sm font-medium tracking-wide uppercase" style={{ color: "#9B7B6B" }}>
            Basecamp Rewards
          </p>
          <h1 className="text-2xl font-bold mt-1" style={{ color: "#6B3A2A" }}>
            What&apos;s your coffee personality?
          </h1>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-lg p-8">
          {/* Progress bar */}
          <div className="flex items-center gap-3 mb-8">
            <div className="flex-1 h-2 rounded-full" style={{ background: "#F3E8D8" }}>
              <div
                className="h-2 rounded-full transition-all duration-500"
                style={{
                  width: `${progressPercent}%`,
                  background: "linear-gradient(90deg, #D4952A, #6B3A2A)",
                }}
              />
            </div>
            <span className="text-sm font-medium whitespace-nowrap" style={{ color: "#9B7B6B" }}>
              {questionIndex + 1} / {totalQuestions}
            </span>
          </div>

          {/* Question */}
          <h2 className="text-xl font-semibold mb-6 leading-snug" style={{ color: "#3D1F12" }}>
            {question}
          </h2>

          {/* Answer buttons */}
          <div className="flex flex-col gap-3">
            {answers.map((answer) => {
              const isSelected = selectedAnswer === answer.personality;
              return (
                <button
                  key={answer.personality}
                  onClick={() => onAnswer(answer.personality)}
                  disabled={isAnimating}
                  className={`answer-btn flex items-center gap-3 w-full text-left px-5 py-4 rounded-2xl border-2 font-medium transition-colors ${
                    isSelected ? "animate-answer-bounce" : ""
                  }`}
                  style={{
                    background: isSelected ? "#FEF3C7" : "#FFF8F0",
                    borderColor: isSelected ? "#D4952A" : "#F3E8D8",
                    color: "#3D1F12",
                    cursor: isAnimating ? "default" : "pointer",
                  }}
                >
                  <span className="text-2xl leading-none">{answer.emoji}</span>
                  <span>{answer.text}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-sm mt-4" style={{ color: "#9B7B6B" }}>
          Take your time — there&apos;s no wrong answer ☕
        </p>
      </div>
    </div>
  );
}
