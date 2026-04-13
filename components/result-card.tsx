'use client';

import { useRef } from 'react';
import { QuizResult } from '@/lib/quiz-data';
import { Button } from '@/components/ui/button';

interface ResultCardProps {
  result: QuizResult;
}

export function ResultCard({ result }: ResultCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!cardRef.current) return;

    try {
      const { default: html2canvas } = await import('html2canvas');
      const canvas = await html2canvas(cardRef.current, {
        quality: 0.95,
        pixelRatio: 2,
        backgroundColor: null,
      });

      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = `ex-quiz-results-${result.category}.png`;
      link.click();
    } catch (error) {
      console.error('Failed to download card:', error);
      alert('Failed to download card. Try using the Share button instead!');
    }
  };

  const handleShare = () => {
    const text = `I got "${result.title}" on The Ex Quiz! How over them am I? Take the quiz and find out: ${window.location.origin}`;
    if (navigator.share) {
      navigator.share({
        title: 'The Ex Quiz',
        text: text,
      });
    } else {
      navigator.clipboard.writeText(text);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="w-full space-y-8 sm:space-y-10 md:space-y-12">
      {/* Premium Gold Luxury Card */}
      <div
        ref={cardRef}
        className="bg-gradient-to-br from-[#1a1410] via-[#2a2218] to-[#1a1410] rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 lg:p-16 text-white shadow-2xl relative overflow-hidden border border-primary/30"
      >
        {/* Luxury gold decorative background elements - responsive sizes */}
        <div className="absolute top-0 right-0 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-gradient-to-bl from-primary/20 to-transparent rounded-full blur-3xl -mr-24 sm:-mr-36 md:-mr-48 -mt-24 sm:-mt-36 md:-mt-48"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-gradient-to-tr from-primary/20 to-transparent rounded-full blur-3xl -ml-24 sm:-ml-36 md:-ml-48 -mb-24 sm:-mb-36 md:-mb-48"></div>
        <div className="absolute top-1/2 left-1/2 w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 bg-gradient-to-br from-accent/10 to-transparent rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="relative z-10 text-center space-y-4 sm:space-y-6 md:space-y-8">
          {/* Luxury Certificate Mark */}
          <div className="text-[10px] sm:text-xs md:text-sm tracking-widest text-primary uppercase font-semibold">
            ✦ Premium Assessment Certificate ✦
          </div>

          {/* Score Display with Gold */}
          <div className="space-y-3 sm:space-y-4 md:space-y-6">
            <div className="text-6xl sm:text-7xl md:text-9xl lg:text-10xl font-serif font-light leading-none bg-gradient-to-b from-primary via-accent to-primary bg-clip-text text-transparent">
              {result.score}
            </div>
            <div className="text-xs sm:text-sm md:text-lg lg:text-xl tracking-widest text-primary font-light">
              out of 100
            </div>
          </div>

          {/* Decorative line */}
          <div className="flex justify-center gap-1 sm:gap-2">
            <div className="w-8 sm:w-10 md:w-12 h-px bg-gradient-to-r from-transparent to-primary"></div>
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-primary"></div>
            <div className="w-8 sm:w-10 md:w-12 h-px bg-gradient-to-l from-transparent to-primary"></div>
          </div>

          {/* Title */}
          <div className="space-y-2 sm:space-y-3 md:space-y-4">
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-light leading-tight text-balance">
              {result.title}
            </h1>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm md:text-base lg:text-lg font-light opacity-90 max-w-xl sm:max-w-2xl mx-auto leading-relaxed px-2 sm:px-0">
            {result.description}
          </p>

          {/* Decorative divider */}
          <div className="flex justify-center gap-2 py-2 sm:py-3 md:py-4">
            <div className="w-6 sm:w-8 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
          </div>

          {/* Footer */}
          <div className="space-y-1 sm:space-y-2 pt-2 sm:pt-4">
            <div className="text-xs sm:text-sm md:text-sm font-light opacity-70 tracking-widest">
              Where Do You Stand
            </div>
            <div className="text-[10px] sm:text-xs md:text-xs font-light opacity-60 tracking-wide">
              Emotional Assessment Certificate
            </div>
          </div>
        </div>
      </div>

      {/* Advice Section with Gold Accent */}
      <div className="bg-gradient-to-br from-card to-[#1f1916] rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 border-2 border-primary/20 space-y-4 sm:space-y-5 md:space-y-6 backdrop-blur-sm">
        <div className="space-y-3 sm:space-y-4 md:space-y-4">
          <h3 className="text-xs sm:text-sm md:text-sm tracking-widest text-primary uppercase font-semibold">
            ✦ Your Path Forward
          </h3>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-foreground font-light leading-relaxed">
            {result.advice}
          </p>
        </div>
        <div className="pt-4 sm:pt-5 md:pt-6 border-t border-primary/20">
          <p className="text-xs sm:text-sm md:text-sm lg:text-base text-muted-foreground font-light italic leading-relaxed">
            Remember: There&apos;s no shame in where you stand. Healing is profoundly personal. Each moment brings you closer to clarity.
          </p>
        </div>
      </div>

      {/* Action Buttons - Responsive */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-2 sm:px-0">
        <Button
          onClick={handleDownload}
          size="lg"
          className="bg-gradient-to-r from-primary to-accent text-primary-foreground hover:from-primary/90 hover:to-accent/90 font-light tracking-wide text-xs sm:text-sm md:text-base px-6 sm:px-10 md:px-14 py-5 sm:py-6 md:py-7 rounded-lg shadow-lg shadow-primary/40 transition-all duration-300 w-full sm:w-auto"
        >
          Download Certificate
        </Button>
        <Button
          onClick={handleShare}
          size="lg"
          variant="outline"
          className="font-light tracking-wide text-xs sm:text-sm md:text-base px-6 sm:px-10 md:px-14 py-5 sm:py-6 md:py-7 rounded-lg border-2 border-primary text-primary hover:bg-primary/10 transition-all duration-300 w-full sm:w-auto"
        >
          Share Results
        </Button>
      </div>
    </div>
  );
}
