'use client';

import { Question } from '@/lib/quiz-data';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';

interface QuizQuestionProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  value: number;
  onValueChange: (value: number) => void;
  onNext: () => void;
  isLastQuestion: boolean;
}

export function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  value,
  onValueChange,
  onNext,
  isLastQuestion
}: QuizQuestionProps) {
  const progress = (questionNumber / totalQuestions) * 100;

  return (
    <div className="w-full max-w-3xl mx-auto px-6 md:px-8 py-8">
      {/* Progress Bar with Gold Gradient */}
      <div className="mb-16">
        <div className="flex justify-between items-center mb-6">
          <span className="text-xs tracking-widest text-primary uppercase font-semibold">
            Question {questionNumber} of {totalQuestions}
          </span>
          <span className="text-sm text-primary font-light">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="w-full h-1.5 bg-card rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary via-accent to-primary transition-all duration-500 shadow-lg shadow-primary/30"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Narrative Text */}
      {question.narrative && (
        <p className="text-sm md:text-base text-muted-foreground italic mb-12 text-center font-light leading-relaxed">
          {question.narrative}
        </p>
      )}

      {/* Main Question */}
      <h2 className="text-4xl md:text-6xl font-serif font-light text-center mb-16 leading-tight text-foreground text-balance">
        {question.text}
      </h2>

      {/* Answer Options */}
      {question.type === 'yesno' ? (
        <div className="flex gap-6 justify-center mb-16">
          <Button
            size="lg"
            className={`px-12 py-7 text-base font-light tracking-wide rounded-lg transition-all duration-300 ${
              value === 1 
                ? 'bg-primary text-primary-foreground hover:bg-primary/85 shadow-lg shadow-primary/40' 
                : 'bg-card text-foreground hover:bg-card/80 border-2 border-primary/30'
            }`}
            onClick={() => onValueChange(1)}
          >
            Yes
          </Button>
          <Button
            size="lg"
            className={`px-12 py-7 text-base font-light tracking-wide rounded-lg transition-all duration-300 ${
              value === 0 
                ? 'bg-accent text-accent-foreground hover:bg-accent/85 shadow-lg shadow-accent/40' 
                : 'bg-card text-foreground hover:bg-card/80 border-2 border-accent/30'
            }`}
            onClick={() => onValueChange(0)}
          >
            No
          </Button>
        </div>
      ) : (
        <div className="mb-16">
          <div className="mb-10">
            <Slider
              value={[value]}
              onValueChange={(vals) => onValueChange(vals[0])}
              min={0}
              max={100}
              step={1}
              className="w-full"
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground px-1 tracking-wide">
            <span>Not at all</span>
            <span className="font-light text-primary text-sm">{value}%</span>
            <span>Absolutely</span>
          </div>
        </div>
      )}

      {/* Next Button */}
      <div className="flex justify-center mt-16">
        <Button
          size="lg"
          onClick={onNext}
          disabled={question.type === 'yesno' && value === -1}
          className="px-14 py-7 bg-primary text-primary-foreground hover:bg-primary/85 font-light tracking-wide rounded-lg shadow-lg shadow-primary/40 transition-all duration-300 disabled:opacity-50"
        >
          {isLastQuestion ? 'Reveal Results' : 'Continue'}
        </Button>
      </div>
    </div>
  );
}
