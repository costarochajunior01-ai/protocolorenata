import { ArrowLeft, ArrowRight, Check, Quote } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { ExpertPortrait } from "@/components/brand";
import { Analyzing } from "@/components/quiz/analyzing";
import { QuizIntro } from "@/components/quiz/quiz-intro";
import { Result } from "@/components/quiz/result";
import { Button } from "@/components/ui/button";
import {
  GOAL_QUESTION,
  PHASES,
  QUESTIONS,
  QUESTIONS_PER_PHASE,
  type QuizQuestion,
} from "@/data/quiz";
import { buildDiagnosis, type Answers } from "@/lib/diagnosis";
import { EXPERT_NAME } from "@/lib/site";
import { cn } from "@/lib/utils";

type Screen =
  | { kind: "question"; index: number }
  | { kind: "note"; phase: number }
  | { kind: "goal" };

/** Ordem das telas: 6 perguntas, frase da Renata, e no fim a pergunta de objetivo. */
const SCREENS: Screen[] = [
  ...QUESTIONS.flatMap((_, index): Screen[] =>
    (index + 1) % QUESTIONS_PER_PHASE === 0
      ? [{ kind: "question", index }, { kind: "note", phase: Math.floor(index / QUESTIONS_PER_PHASE) }]
      : [{ kind: "question", index }],
  ),
  { kind: "goal" },
];

type Step = "intro" | "analyzing" | "result" | number;

const LAST = SCREENS.length - 1;

export function QuizFlow() {
  const [step, setStep] = useState<Step>("intro");
  const [answers, setAnswers] = useState<Answers>({});
  const container = useRef<HTMLDivElement>(null);
  const shouldFocus = useRef(false);

  useEffect(() => {
    if (!shouldFocus.current) return;
    shouldFocus.current = false;
    window.scrollTo({ top: 0 });
    container.current?.focus({ preventScroll: true });
  }, [step]);

  const go = useCallback((next: Step) => {
    shouldFocus.current = true;
    setStep(next);
  }, []);

  const showResult = useCallback(() => go("result"), [go]);
  const diagnosis = useMemo(() => buildDiagnosis(answers), [answers]);
  const screen = typeof step === "number" ? SCREENS[step] : undefined;
  const back = () => {
    if (typeof step === "number") go(step === 0 ? "intro" : step - 1);
  };
  const forward = () => {
    if (typeof step === "number") go(step === LAST ? "analyzing" : step + 1);
  };
  const question =
    screen?.kind === "question"
      ? QUESTIONS[screen.index]
      : screen?.kind === "goal"
        ? GOAL_QUESTION
        : undefined;
  const answered =
    screen?.kind === "question"
      ? screen.index + 1
      : screen?.kind === "note"
        ? (screen.phase + 1) * QUESTIONS_PER_PHASE
        : QUESTIONS.length;

  return (
    <div ref={container} tabIndex={-1} className="outline-hidden">
      {step === "intro" && <QuizIntro onStart={() => go(0)} />}

      {screen && (
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
          <QuizProgress answered={answered} isGoal={screen.kind === "goal"} />
          {question && (
            <QuestionCard
              key={question.id}
              question={question}
              selected={answers[question.id]}
              isLast={screen.kind === "goal"}
              onSelect={(index) => setAnswers((prev) => ({ ...prev, [question.id]: index }))}
              onBack={back}
              onContinue={forward}
            />
          )}
          {screen.kind === "note" && (
            <PhaseNote key={screen.phase} phase={screen.phase} onBack={back} onContinue={forward} />
          )}
        </div>
      )}

      {step === "analyzing" && <Analyzing onDone={showResult} />}

      {step === "result" && (
        <Result
          diagnosis={diagnosis}
          onRestart={() => {
            setAnswers({});
            go("intro");
          }}
        />
      )}
    </div>
  );
}

function QuizProgress({ answered, isGoal }: { answered: number; isGoal: boolean }) {
  const phaseIndex = Math.min(Math.floor((answered - 1) / QUESTIONS_PER_PHASE), PHASES.length - 1);
  const phase = PHASES[phaseIndex];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <p className="eyebrow">
          {isGoal ? "Seu objetivo" : `Tópico ${phaseIndex + 1} de ${PHASES.length}`}
          {!isGoal && phase ? ` · ${phase.title}` : ""}
        </p>
        <p className="shrink-0 text-sm text-muted-foreground">
          {isGoal ? "Pergunta final" : `Pergunta ${answered} de ${QUESTIONS.length}`}
        </p>
      </div>
      <div
        role="progressbar"
        aria-label="Progresso do diagnóstico"
        aria-valuemin={1}
        aria-valuemax={QUESTIONS.length}
        aria-valuenow={answered}
        className="grid grid-cols-3 gap-2"
      >
        {PHASES.map((item, index) => {
          const done = Math.min(
            Math.max(answered - index * QUESTIONS_PER_PHASE, 0),
            QUESTIONS_PER_PHASE,
          );
          return (
            <span key={item.title} className="h-1.5 overflow-hidden rounded-full bg-muted">
              <span
                className="block h-full rounded-full bg-gradient-primary transition-[width] duration-500 ease-out"
                style={{ width: `${(done / QUESTIONS_PER_PHASE) * 100}%` }}
              />
            </span>
          );
        })}
      </div>
    </div>
  );
}

function PhaseNote({
  phase,
  onBack,
  onContinue,
}: {
  phase: number;
  onBack: () => void;
  onContinue: () => void;
}) {
  const item = PHASES[phase];
  if (!item) return null;

  return (
    <article className="flex flex-col gap-6 rounded-[2rem] border border-border bg-card p-6 shadow-soft motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-right-4 motion-safe:duration-500 sm:p-10">
      <p className="eyebrow">
        Tópico {String(phase + 1).padStart(2, "0")} concluído · {item.title}
      </p>
      <figure className="flex flex-col gap-6">
        <Quote className="size-8 text-gold" aria-hidden="true" />
        <blockquote className="font-display text-3xl leading-snug font-semibold text-pretty sm:text-4xl">
          {item.note}
        </blockquote>
        <figcaption className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
          <ExpertPortrait className="size-14 shrink-0 rounded-2xl" />
          <span className="min-w-0">
            <span className="block truncate font-display text-xl font-semibold">{EXPERT_NAME}</span>
            <span className="block text-sm text-muted-foreground">Criadora do método</span>
          </span>
        </figcaption>
      </figure>
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="button" variant="ghost" className="h-12 text-base" onClick={onBack}>
          <ArrowLeft />
          Voltar
        </Button>
        <Button type="button" variant="hero" size="xl" onClick={onContinue}>
          Continuar
          <ArrowRight />
        </Button>
      </div>
    </article>
  );
}

interface QuestionCardProps {
  question: QuizQuestion;
  selected: number | undefined;
  isLast: boolean;
  onSelect: (index: number) => void;
  onBack: () => void;
  onContinue: () => void;
}

function QuestionCard({ question, selected, isLast, onSelect, onBack, onContinue }: QuestionCardProps) {
  const chosen = selected === undefined ? undefined : question.options[selected];

  return (
    <article className="rounded-[2rem] border border-border bg-card p-6 shadow-soft motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-right-4 motion-safe:duration-500 sm:p-10">
      <form
        className="flex flex-col gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          if (chosen) onContinue();
        }}
      >
        <fieldset className="flex flex-col gap-6">
          <legend className="font-display text-3xl leading-tight font-semibold text-balance sm:text-4xl">
            {question.prompt}
          </legend>
          <div className="grid gap-3">
            {question.options.map((option, index) => {
              const id = `${question.id}-option-${index}`;
              const checked = selected === index;
              return (
                <div key={option.label}>
                  <input
                    id={id}
                    type="radio"
                    name={question.id}
                    value={index}
                    checked={checked}
                    onChange={() => onSelect(index)}
                    className="peer sr-only"
                  />
                  <label
                    htmlFor={id}
                    className="grid min-h-14 cursor-pointer grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border-2 border-border bg-background px-5 py-4 text-lg leading-snug transition-all duration-200 peer-checked:border-primary peer-checked:bg-secondary peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50 hover:border-primary/60 active:scale-[0.99]"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-6 items-center justify-center rounded-full border-2 border-input bg-card transition-colors",
                        checked && "border-primary bg-primary",
                      )}
                    >
                      {checked && <Check className="size-4 text-primary-foreground" />}
                    </span>
                    {option.label}
                  </label>
                </div>
              );
            })}
          </div>
        </fieldset>

        {chosen && (
          <div
            key={selected}
            role="status"
            className="rounded-2xl border-l-4 border-gold bg-background px-5 py-4 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 motion-safe:duration-300"
          >
            <p className="eyebrow">Sobre a sua resposta</p>
            <p className="mt-2 text-lg leading-relaxed">{chosen.insight}</p>
          </div>
        )}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button type="button" variant="ghost" className="h-12 text-base" onClick={onBack}>
            <ArrowLeft />
            Voltar
          </Button>
          <Button type="submit" variant="hero" size="xl" disabled={!chosen}>
            {isLast ? "Ver meu diagnóstico" : "Continuar"}
            <ArrowRight />
          </Button>
        </div>
      </form>
    </article>
  );
}
