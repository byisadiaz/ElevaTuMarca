"use client";

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { universalStyles } from '@/lib/data';

type StepConfig = {
  title: string;
  subtitle: string;
  selections: number;
};

type StepKeywordsProps = {
  stepConfig: StepConfig;
  onSubmit: (keywords: string[]) => void;
  onBack: () => void;
};

const shuffle = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const allKeywords = Object.values(universalStyles).flatMap(style => style.keywords);
const uniqueKeywords = [...new Set(allKeywords)];

export function StepKeywords({ stepConfig, onSubmit, onBack }: StepKeywordsProps) {
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);

  const keywordsForStep = useMemo(() => shuffle(uniqueKeywords).slice(0, 24), []);
  
  const remainingSelections = stepConfig.selections - selectedKeywords.length;
  const isStepComplete = remainingSelections === 0;

  const handleKeywordClick = (keyword: string) => {
    if (selectedKeywords.includes(keyword)) {
      setSelectedKeywords(prev => prev.filter(k => k !== keyword));
    } else if (selectedKeywords.length < stepConfig.selections) {
      setSelectedKeywords(prev => [...prev, keyword]);
    }
  };

  const handleSubmit = () => {
    if (isStepComplete) {
      onSubmit(selectedKeywords);
    }
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl md:text-4xl font-headline font-bold mb-3">{stepConfig.title}</h2>
      <p className="text-gray-600 mb-8">{stepConfig.subtitle}</p>
      <div className="flex flex-wrap justify-center gap-3 md:gap-4">
        {keywordsForStep.map(keyword => {
          const isSelected = selectedKeywords.includes(keyword);
          const isDisabled = !isSelected && selectedKeywords.length >= stepConfig.selections;

          return (
            <button
              key={keyword}
              onClick={() => handleKeywordClick(keyword)}
              disabled={isDisabled}
              className={cn(
                "keyword-btn px-4 py-2 rounded-full font-medium text-sm md:text-base border transition-all duration-300",
                "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
                isSelected
                  ? "bg-primary text-primary-foreground border-primary scale-105 shadow-lg"
                  : "bg-background hover:bg-primary/10 hover:border-primary",
                isDisabled && "opacity-50 cursor-not-allowed"
              )}
            >
              {keyword}
            </button>
          );
        })}
      </div>
      <p className="mt-6 text-gray-500 font-medium">
        Selecciones restantes: {remainingSelections}
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Button
            onClick={onBack}
            size="lg"
            variant="outline"
            className="font-bold py-3 px-8 rounded-lg"
        >
            Atrás
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={!isStepComplete}
          size="lg"
          className="bg-accent text-accent-foreground font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-accent/90 transition-transform transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Siguiente
        </Button>
      </div>
    </div>
  );
}
