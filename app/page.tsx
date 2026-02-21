"use client";

import { useState } from "react";
import QuizQuestion from "./components/QuizQuestion";
import Results from "./components/Results";

export const PERSONALITIES = {
  "Cozy Classic": {
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup",
    image: "/cozy-classic.jpg",
    emoji: "🛋️",
  },
  "Sweet Enthusiast": {
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
    image: "/caramel-latte.jpg",
    emoji: "🧁",
  },
  "Health Nut": {
    coffee: "Oat Milk Americano",
    tagline: "Wellness in every sip",
    image: "/oat-americano.jpg",
    emoji: "🏃",
  },
  "Practical Pragmatist": {
    coffee: "Large Drip, Whatever's Fresh",
    tagline: "Just make it work",
    image: "/drip-coffee.jpg",
    emoji: "✅",
  },
} as const;

const QUESTIONS = [
  {
    question: "Your ideal Saturday morning looks like...",
    answers: [
      { text: "Slow start, blanket, good book", emoji: "🛋️", personality: "Cozy Classic" },
      { text: "Brunch with friends, somewhere fun", emoji: "🧁", personality: "Sweet Enthusiast" },
      { text: "Early run, farmers market, feel-good vibes", emoji: "🏃", personality: "Health Nut" },
      { text: "Errands done by 9am, productive and efficient", emoji: "✅", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "Your go-to vacation style is...",
    answers: [
      { text: "Cabin in the woods, zero plans", emoji: "🏡", personality: "Cozy Classic" },
      { text: "All-inclusive resort, poolside fun", emoji: "🌴", personality: "Sweet Enthusiast" },
      { text: "Hiking trip, healthy food, fresh air", emoji: "🥾", personality: "Health Nut" },
      { text: "Packed itinerary, see everything", emoji: "🗺️", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "When you need to recharge, you...",
    answers: [
      { text: "Couch, comfort show, snacks", emoji: "📺", personality: "Cozy Classic" },
      { text: "Call a friend, make plans", emoji: "👯", personality: "Sweet Enthusiast" },
      { text: "Walk outside, breathe fresh air", emoji: "🌿", personality: "Health Nut" },
      { text: "Knock out your to-do list", emoji: "📝", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "Your ideal work environment is...",
    answers: [
      { text: "Home, cozy corner, soft music", emoji: "🕯️", personality: "Cozy Classic" },
      { text: "Buzzy café, people around", emoji: "☕", personality: "Sweet Enthusiast" },
      { text: "Bright, clean, lots of natural light", emoji: "🪴", personality: "Health Nut" },
      { text: "Wherever gets the job done", emoji: "💻", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "Your relationship with dessert is...",
    answers: [
      { text: "Yes, especially something warm and homemade", emoji: "🍪", personality: "Cozy Classic" },
      { text: "Always room for dessert, life's short", emoji: "🍰", personality: "Sweet Enthusiast" },
      { text: "Fruit counts, right?", emoji: "🍓", personality: "Health Nut" },
      { text: "Dessert if it's there, no big deal", emoji: "🤷", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "Your friends would describe you as...",
    answers: [
      { text: "The warm, reliable one", emoji: "🤗", personality: "Cozy Classic" },
      { text: "The fun one who plans the group trips", emoji: "🎉", personality: "Sweet Enthusiast" },
      { text: "The healthy, motivated one", emoji: "💪", personality: "Health Nut" },
      { text: "The one who actually gets things done", emoji: "🔧", personality: "Practical Pragmatist" },
    ],
  },
];

type Scores = Record<string, number>;

const INITIAL_SCORES: Scores = {
  "Cozy Classic": 0,
  "Sweet Enthusiast": 0,
  "Health Nut": 0,
  "Practical Pragmatist": 0,
};

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Scores>(INITIAL_SCORES);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  function handleAnswer(personality: string) {
    if (isAnimating) return;
    setIsAnimating(true);
    setSelectedAnswer(personality);

    setTimeout(() => {
      setScores((prev) => ({ ...prev, [personality]: (prev[personality] || 0) + 1 }));
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnimating(false);
    }, 500);
  }

  function handleRetake() {
    setCurrentQuestion(0);
    setScores(INITIAL_SCORES);
    setSelectedAnswer(null);
    setIsAnimating(false);
  }

  if (currentQuestion >= QUESTIONS.length) {
    return (
      <Results
        scores={scores}
        personalities={PERSONALITIES}
        totalQuestions={QUESTIONS.length}
        onRetake={handleRetake}
      />
    );
  }

  return (
    <QuizQuestion
      key={currentQuestion}
      question={QUESTIONS[currentQuestion].question}
      answers={QUESTIONS[currentQuestion].answers}
      onAnswer={handleAnswer}
      questionIndex={currentQuestion}
      totalQuestions={QUESTIONS.length}
      selectedAnswer={selectedAnswer}
      isAnimating={isAnimating}
    />
  );
}
