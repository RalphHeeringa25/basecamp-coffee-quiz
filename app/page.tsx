"use client";

import { useState } from "react";
import QuizQuestion from "./components/QuizQuestion";
import Results from "./components/Results";

export const PERSONALITIES = {
  "Cozy Classic": {
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup",
    description:
      "You know that the best moments in life happen slowly. You have a gift for turning ordinary mornings into rituals — the right mug, the right chair, the right pace. Coffee isn't a caffeine hit for you, it's the signal that the day can begin on your terms. Your people love you for your steadiness, and your local barista probably already knows your order.",
    image: "/cozy-classic.jpg",
    emoji: "🛋️",
  },
  "Sweet Enthusiast": {
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
    description:
      "You bring the energy that makes everything more fun. Where others see a Tuesday, you see an opportunity. You order the seasonal special, you remember everyone's birthdays, and you genuinely believe life is better with a little sweetness in it. Coffee is part of the experience for you — not just the drink, but the vibe, the moment, the people around you.",
    image: "/caramel-latte.jpg",
    emoji: "🧁",
  },
  "Health Nut": {
    coffee: "Oat Milk Americano",
    tagline: "Wellness in every sip",
    description:
      "You treat your body like it matters — because it does. You're not rigid about it, you just feel better when you're taking care of yourself, and that intention carries into everything, including what's in your cup. Clean, honest, and purposeful. You inspire the people around you without even trying, and your morning routine is something most people only aspire to.",
    image: "/oat-americano.jpg",
    emoji: "🏃",
  },
  "Practical Pragmatist": {
    coffee: "Large Drip, Whatever's Fresh",
    tagline: "Just make it work",
    description:
      "You get things done. While others are still deciding, you're already halfway through your to-do list. You don't need the fanciest order or the trendiest roast — you need something reliable that keeps you moving. Coffee is fuel, and you respect that. People come to you when they need something actually figured out, and you never let them down.",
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
