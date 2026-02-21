"use client";

import { useEffect } from "react";
import Image from "next/image";

interface PersonalityData {
  coffee: string;
  tagline: string;
  description: string;
  image: string;
  emoji: string;
}

interface Props {
  scores: Record<string, number>;
  personalities: Record<string, PersonalityData>;
  totalQuestions: number;
  onRetake: () => void;
}

export default function Results({ scores, personalities, totalQuestions, onRetake }: Props) {
  useEffect(() => {
    import("canvas-confetti").then((mod) => {
      const confetti = mod.default;
      const colors = ["#6B3A2A", "#D4952A", "#FFF8F0", "#F59E0B", "#FDE68A"];

      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, colors });

      setTimeout(() => {
        confetti({ particleCount: 60, angle: 60, spread: 55, origin: { x: 0 }, colors });
      }, 300);

      setTimeout(() => {
        confetti({ particleCount: 60, angle: 120, spread: 55, origin: { x: 1 }, colors });
      }, 500);
    });
  }, []);

  const sorted = Object.entries(scores)
    .map(([name, score]) => ({
      name,
      score,
      percentage: Math.round((score / totalQuestions) * 100),
      ...personalities[name],
    }))
    .sort((a, b) => b.percentage - a.percentage);

  const top = sorted[0];

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: "#FFF8F0" }}
    >
      <div className="w-full max-w-xl">
        {/* Header */}
        <div className="text-center mb-6 animate-fade-up">
          <p className="text-sm font-medium tracking-wide uppercase" style={{ color: "#9B7B6B" }}>
            Basecamp Rewards
          </p>
          <h1 className="text-2xl font-bold mt-1" style={{ color: "#6B3A2A" }}>
            Your coffee personality is...
          </h1>
        </div>

        {/* Hero result card */}
        <div
          className="bg-white rounded-3xl shadow-lg overflow-hidden mb-5 animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="relative h-52 w-full">
            <Image
              src={top.image}
              alt={top.name}
              fill
              style={{ objectFit: "cover" }}
              priority
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)" }} />
            <div className="absolute bottom-4 left-6 text-white">
              <p className="text-sm opacity-80">You&apos;re a...</p>
              <h2 className="text-3xl font-bold">
                {top.emoji} {top.name}
              </h2>
            </div>
          </div>
          <div className="p-6">
            <p className="text-lg font-medium" style={{ color: "#6B3A2A" }}>
              &ldquo;{top.tagline}&rdquo;
            </p>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: "#5C3D2E" }}>
              {top.description}
            </p>
            <p className="mt-4 text-sm" style={{ color: "#9B7B6B" }}>
              Your perfect cup:{" "}
              <strong style={{ color: "#3D1F12" }}>{top.coffee}</strong>
            </p>
          </div>
        </div>

        {/* Full flavor profile */}
        <div
          className="bg-white rounded-3xl shadow-lg p-6 mb-5 animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          <h3 className="font-semibold mb-5" style={{ color: "#6B3A2A" }}>
            Your full flavor profile
          </h3>
          <div className="flex flex-col gap-4">
            {sorted.map((p, i) => (
              <div
                key={p.name}
                className="animate-fade-up"
                style={{ animationDelay: `${0.25 + i * 0.1}s` }}
              >
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-sm font-medium" style={{ color: "#3D1F12" }}>
                    {p.emoji} {p.name}
                  </span>
                  <span className="text-sm font-bold" style={{ color: "#D4952A" }}>
                    {p.percentage}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full" style={{ background: "#F3E8D8" }}>
                  <div
                    className="h-2.5 rounded-full"
                    style={{
                      width: `${p.percentage}%`,
                      background:
                        i === 0
                          ? "linear-gradient(90deg, #D4952A, #6B3A2A)"
                          : "#C4A882",
                      transition: "width 0.7s ease-out",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Retake */}
        <div
          className="text-center animate-fade-up"
          style={{ animationDelay: "0.5s" }}
        >
          <button
            onClick={onRetake}
            className="btn-primary px-8 py-3 rounded-full font-semibold transition-colors"
            style={{ background: "#6B3A2A", color: "#FFF8F0" }}
          >
            Retake Quiz
          </button>
          <p className="mt-3 text-sm" style={{ color: "#9B7B6B" }}>
            Come find your perfect cup at your local Basecamp ☕
          </p>
        </div>
      </div>
    </div>
  );
}
