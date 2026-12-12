import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { Analyzing } from "@/components/quiz/analyzing";
import { QuizIntro } from "@/components/quiz/quiz-intro";
import { Result } from "@/components/quiz/result";
import { Button } from "@/components/ui/button";
import { PHASES, QUESTIONS, QUESTIONS_PER_PHASE, type QuizQuestion } from "@/data/quiz";
import { buildDiagnosis, type Answers } from "@/lib/diagnosis";
import { cn } from "@/lib/utils";

type Step = "intro" | "analyzing" | "result" | number;

const LAST = QUESTIONS.length - 1;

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
  const question = typeof step === "number" ? QUESTIONS[step] : undefined;

  return (
    <div ref={container} tabIndex={-1} className="outline-hidden">
      {step === "intro" && <QuizIntro onStart={() => go(0)} />}

      {typeof step === "number" && question && (
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
          <QuizProgress current={step} />
          <QuestionCard
            key={question.id}
            question={question}
            selected={answers[question.id]}
            isLast={step === LAST}
            onSelect={(index) => setAnswers((prev) => ({ ...prev, [question.id]: index }))}
            onBack={() => go(step === 0 ? "intro" : step - 1)}
            onContinue={() => go(step === LAST ? "analyzing" : step + 1)}
          />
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

function QuizProgress({ current }: { current: number }) {
  const phaseIndex = Math.floor(current / QUESTIONS_PER_PHASE);
  const phase = PHASES[phaseIndex];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <p className="eyebrow">
          Etapa {phaseIndex + 1} de {PHASES.length}
          {phase ? ` · ${phase.title}` : ""}
        </p>
        <p className="shrink-0 text-sm text-muted-foreground">
          Pergunta {current + 1} de {QUESTIONS.length}
        </p>
      </div>
      <div
        role="progressbar"
        aria-label="Progresso do diagnóstico"
        aria-valuemin={1}
        aria-valuemax={QUESTIONS.length}
        aria-valuenow={current + 1}
        className="grid grid-cols-3 gap-2"
      >
        {PHASES.map((item, index) => {
          const answered = Math.min(
            Math.max(current + 1 - index * QUESTIONS_PER_PHASE, 0),
            QUESTIONS_PER_PHASE,
          );
          return (
            <span key={item.title} className="h-1.5 overflow-hidden rounded-full bg-muted">
              <span
                className="block h-full rounded-full bg-gradient-primary transition-[width] duration-500 ease-out"
                style={{ width: `${(answered / QUESTIONS_PER_PHASE) * 100}%` }}
              />
            </span>
          );
        })}
      </div>
    </div>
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
