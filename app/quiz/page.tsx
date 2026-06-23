"use client";

import { useState } from "react";
import Link from "next/link";
import { questions, resultProfiles, scoreQuiz, type QuizAnswer } from "@/lib/quiz";
import { supabase } from "@/lib/supabase";

export default function QuizPage() {
  const [step, setStep] = useState(0); // 0-indexed question index
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [resultProfile, setResultProfile] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const currentQ = questions[step];
  const progress = ((step + 1) / questions.length) * 100;
  const isLast = step === questions.length - 1;

  function handleSelect(label: string) {
    setSelected(label);
  }

  async function handleNext() {
    if (!selected) return;

    const newAnswers: QuizAnswer[] = [
      ...answers,
      { questionId: currentQ.id, value: selected },
    ];
    setAnswers(newAnswers);
    setSelected(null);

    if (isLast) {
      const profile = scoreQuiz(newAnswers);
      setResultProfile(profile);

      // Save to Supabase (fire-and-forget, no email capture yet)
      setSubmitting(true);
      try {
        await supabase.from("quiz_submissions").insert({
          answers: Object.fromEntries(newAnswers.map((a) => [a.questionId, a.value])),
          result_profile: profile,
        });
      } catch {
        // Non-blocking — don't surface Supabase errors to the user
      } finally {
        setSubmitting(false);
      }
    } else {
      setStep((s) => s + 1);
    }
  }

  function handleBack() {
    if (step === 0) return;
    const prev = answers[answers.length - 1];
    setSelected(prev?.value ?? null);
    setAnswers((a) => a.slice(0, -1));
    setStep((s) => s - 1);
  }

  // Results screen
  if (resultProfile) {
    const profile = resultProfiles[resultProfile];
    return (
      <>
        <div className="bg-navy">
          <div className="max-w-2xl mx-auto px-6 py-12">
            <p className="text-[11px] font-medium tracking-[1.2px] uppercase text-amber-brand mb-3">
              Your results
            </p>
            <h1 className="font-fraunces text-2xl font-semibold text-cream leading-snug">
              {profile.title}
            </h1>
          </div>
        </div>

        <div className="max-w-2xl mx-auto px-6 py-10">
          <p className="text-sm text-navy/60 leading-relaxed mb-8">{profile.summary}</p>

          <h2 className="font-medium text-sm text-navy mb-4 uppercase tracking-wide text-[11px]">
            Five things you can start this week
          </h2>

          <div className="space-y-3 mb-10">
            {profile.tips.map((tip) => (
              <div
                key={tip.heading}
                className="flex gap-4 bg-navy/5 rounded-xl p-4"
              >
                <span className="text-xl mt-0.5">{tip.icon}</span>
                <div>
                  <p className="font-medium text-sm text-navy mb-1">{tip.heading}</p>
                  <p className="text-sm text-navy/55 leading-relaxed">{tip.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-navy/10 pt-8 text-center">
            <p className="text-sm text-navy/55 mb-5">
              Ready to go deeper? I can help you turn these starting points into a real system.
            </p>
            <Link href="/contact" className="btn-primary">
              Talk to me about your business →
            </Link>
          </div>
        </div>
      </>
    );
  }

  // Quiz screen
  return (
    <div className="max-w-2xl mx-auto px-6 pt-16 pb-16">
      <p className="text-[11px] font-medium tracking-[1.2px] uppercase text-amber-brand mb-3">
        Free intake quiz
      </p>
      <h1 className="font-fraunces text-2xl font-semibold text-navy mb-2">
        What's slowing you down?
      </h1>
      <p className="text-sm text-navy/55 leading-relaxed mb-8">
        Five questions to help you identify where things are breaking down — and
        what you can start doing about it right now.
      </p>

      {/* Progress bar */}
      <div className="h-0.5 bg-navy/10 rounded-full mb-8">
        <div
          className="h-0.5 bg-amber-brand rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Question */}
      <p className="text-base font-medium text-navy mb-5 leading-snug">
        {currentQ.text}
      </p>

      <div className="space-y-2.5 mb-8">
        {currentQ.options.map((opt) => (
          <button
            key={opt.label}
            onClick={() => handleSelect(opt.label)}
            className={`w-full text-left px-4 py-3.5 border rounded-lg text-sm transition-colors duration-150 ${
              selected === opt.label
                ? "border-amber-brand bg-amber-light text-navy"
                : "border-navy/15 bg-white text-navy hover:border-navy/30 hover:bg-navy/3"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {step > 0 && (
            <button
              onClick={handleBack}
              className="text-sm text-navy/40 hover:text-navy transition-colors"
            >
              ← Back
            </button>
          )}
          <span className="text-sm text-navy/35">
            {step + 1} of {questions.length}
          </span>
        </div>

        <button
          onClick={handleNext}
          disabled={!selected || submitting}
          className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isLast ? (submitting ? "Saving…" : "See my results →") : "Next →"}
        </button>
      </div>
    </div>
  );
}
