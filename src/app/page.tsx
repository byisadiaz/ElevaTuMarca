"use client";

import React, { useState, useMemo } from 'react';
import { Header } from '@/components/brand-dna/Header';
import { IntroSection } from '@/components/brand-dna/IntroSection';
import { StepBrandInfo, type BrandInfo } from '@/components/brand-dna/StepBrandInfo';
import { StepKeywords } from '@/components/brand-dna/StepKeywords';
import { ResultsSection, type ContentIdea } from '@/components/brand-dna/ResultsSection';
import { CtaSection } from '@/components/brand-dna/CtaSection';
import { Footer } from '@/components/brand-dna/Footer';
import { LoadingSpinner } from '@/components/brand-dna/LoadingSpinner';
import { Progress } from '@/components/ui/progress';
import { Card } from '@/components/ui/card';
import { testSteps } from '@/lib/data';
import { determineBrandArchetype } from '@/ai/flows/determine-brand-archetype';
import { generateContentIdeas } from '@/ai/flows/generate-content-ideas';
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [step, setStep] = useState(0); // 0: brand-info, 1-3: keywords, 4: loading, 5: results
  const [brandInfo, setBrandInfo] = useState<BrandInfo | null>(null);
  const [allSelectedKeywords, setAllSelectedKeywords] = useState<string[]>([]);
  const [archetypes, setArchetypes] = useState<string[]>([]);
  const [contentIdeas, setContentIdeas] = useState<ContentIdea[]>([]);
  const { toast } = useToast();

  const handleBrandInfoSubmit = (data: BrandInfo) => {
    setBrandInfo(data);
    setStep(1);
  };

  const handleKeywordsSubmit = (selectedKeywords: string[]) => {
    const updatedKeywords = [...allSelectedKeywords, ...selectedKeywords];
    setAllSelectedKeywords(updatedKeywords);

    if (step < testSteps.length) {
      setStep(step + 1);
    } else {
      runAIAnalysis(updatedKeywords);
    }
  };

  const runAIAnalysis = async (finalKeywords: string[]) => {
    setStep(4); // Loading state
    if (!brandInfo) {
      toast({ title: "Error", description: "Brand information is missing.", variant: "destructive" });
      setStep(0);
      return;
    }

    try {
      const archetypeResult = await determineBrandArchetype({ keywords: finalKeywords });
      if (!archetypeResult || archetypeResult.archetypes.length === 0) {
        toast({ title: "Analysis Incomplete", description: "We couldn't determine your archetypes. Please try selecting keywords again.", variant: "destructive" });
        setStep(testSteps.length);
        setAllSelectedKeywords(allSelectedKeywords.slice(0, allSelectedKeywords.length - testSteps[testSteps.length-1].selections));
        return;
      }
      setArchetypes(archetypeResult.archetypes);

      const contentIdeasResult = await generateContentIdeas({
        brandName: brandInfo.brandName,
        dominantStyles: archetypeResult.archetypes,
      });
      setContentIdeas(contentIdeasResult);
      setStep(5);
    } catch (error) {
      console.error("AI analysis failed:", error);
      toast({ title: "An Error Occurred", description: "Something went wrong during the analysis. Please try again.", variant: "destructive" });
      setStep(testSteps.length);
    }
  };

  const progressValue = useMemo(() => {
    const totalSteps = testSteps.length + 1; // +1 for brand info form
    if (step > totalSteps) return 100;
    return (step / totalSteps) * 100;
  }, [step]);
  
  const showTestContainer = step < 5;
  const showResults = step === 5;

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
      <Header />
      <main>
        <IntroSection />
        
        {showTestContainer && (
          <section id="test-section" className="py-12 md:py-20">
            <Card className="bg-card/80 p-6 sm:p-8 md:p-12 text-center rounded-2xl animate-fade-in">
              <Progress value={progressValue} className="mb-8 h-2.5" />
              {step === 0 && <StepBrandInfo onSubmit={handleBrandInfoSubmit} />}
              {step > 0 && step <= testSteps.length && (
                <StepKeywords 
                  key={step} 
                  stepConfig={testSteps[step - 1]} 
                  onSubmit={handleKeywordsSubmit} 
                />
              )}
              {step === 4 && <LoadingSpinner />}
            </Card>
          </section>
        )}

        {showResults && brandInfo && (
          <>
            <ResultsSection 
              brandName={brandInfo.brandName}
              archetypes={archetypes}
              contentIdeas={contentIdeas}
            />
            <CtaSection />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
