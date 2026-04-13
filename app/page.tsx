'use client';

import { useState, useEffect } from 'react';
import { quizQuestions, calculateResult } from '@/lib/quiz-data';
import { QuizQuestion } from '@/components/quiz-question';
import { ResultCard } from '@/components/result-card';
import { Button } from '@/components/ui/button';

type QuizState = 'intro' | 'quiz' | 'results';

export default function Home() {
  const [state, setState] = useState<QuizState>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<Record<string, number>>({});
  const [isLoaded, setIsLoaded] = useState(false);

  // Load responses from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('exQuizResponses');
    if (saved) {
      setResponses(JSON.parse(saved));
    }
    setIsLoaded(true);
  }, []);

  // Save responses to localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('exQuizResponses', JSON.stringify(responses));
    }
  }, [responses, isLoaded]);

  const handleQuestionAnswer = (value: number) => {
    const questionId = quizQuestions[currentQuestion].id;
    setResponses(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setState('results');
    }
  };

  const handleRestartQuiz = () => {
    setResponses({});
    setCurrentQuestion(0);
    setState('intro');
    localStorage.removeItem('exQuizResponses');
  };

  const question = quizQuestions[currentQuestion];
  const currentResponse = responses[question.id] ?? (question.type === 'yesno' ? -1 : 0);
  const result = calculateResult(responses);

  return (
    <main className="min-h-screen bg-background flex items-center justify-center py-12 md:py-20 relative overflow-hidden">
      {/* Decorative gold accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-primary/15 to-transparent rounded-full blur-3xl -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-primary/15 to-transparent rounded-full blur-3xl -ml-48 -mb-48"></div>

      {state === 'intro' && (
        <div className="w-full max-w-3xl mx-auto px-6 md:px-8 text-center fade-in relative z-10">
          <div className="mb-16 space-y-8">
            <div>
              <div className="text-xs md:text-sm tracking-widest text-primary uppercase font-semibold mb-8 block">
                ✦ Premium Assessment ✦
              </div>
              <h1 className="text-6xl md:text-8xl font-serif font-light leading-tight text-foreground text-balance">
                Where Do You
                <br />
                <span className="text-primary">Stand</span>
              </h1>
            </div>
            <div className="flex justify-center">
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
            </div>
          </div>

          <div className="mb-16 space-y-6 max-w-2xl mx-auto">
            <p className="text-lg md:text-xl text-foreground font-light leading-relaxed">
              An intimate psychological assessment to determine your true emotional status. Discover whether you&apos;ve truly moved forward or remain entangled in the past.
            </p>
            <p className="text-sm md:text-base text-muted-foreground font-light leading-relaxed">
              Ten thoughtful questions. Complete honesty. One revealing result.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              onClick={() => setState('quiz')}
              className="bg-primary text-primary-foreground hover:bg-primary/85 font-light tracking-wide text-base px-14 py-7 rounded-lg shadow-lg shadow-primary/30 transition-all duration-300"
            >
              Begin Assessment
            </Button>
            {Object.keys(responses).length > 0 && (
              <Button
                size="lg"
                onClick={() => setState('results')}
                variant="outline"
                className="font-light tracking-wide text-base px-14 py-7 rounded-lg border-2 border-primary text-primary hover:bg-primary/10 transition-all duration-300"
              >
                View Results
              </Button>
            )}
          </div>
        </div>
      )}

      {state === 'quiz' && (
        <div className="fade-in w-full">
          <QuizQuestion
          question={question}
          questionNumber={currentQuestion + 1}
          totalQuestions={quizQuestions.length}
          value={currentResponse}
          onValueChange={handleQuestionAnswer}
          onNext={handleNextQuestion}
          isLastQuestion={currentQuestion === quizQuestions.length - 1}
          />
        </div>
      )}

      {state === 'results' && (
        <div className="w-full max-w-4xl mx-auto px-6 fade-in space-y-12 relative z-10">
          <ResultCard result={result} />
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={handleRestartQuiz}
              size="lg"
              variant="outline"
              className="font-light tracking-wide text-base px-14 py-7 rounded-lg border-2 border-primary text-primary hover:bg-primary/10 transition-all duration-300"
            >
              Retake Assessment
            </Button>
          </div>
        </div>
      )}
    </main>
  );
}
