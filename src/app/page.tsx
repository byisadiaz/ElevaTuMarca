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
  const [step, setStep] = useState(0); // 0: intro, 1: brand-info, 2-4: keywords, 5: loading, 6: results
  const [brandInfo, setBrandInfo] = useState<BrandInfo | null>(null);
  const [allSelectedKeywords, setAllSelectedKeywords] = useState<string[]>([]);
  const [archetypes, setArchetypes] = useState<string[]>([]);
  const [contentIdeas, setContentIdeas] = useState<ContentIdea[]>([]);
  const [isGeneratingIdeas, setIsGeneratingIdeas] = useState(false);
  const { toast } = useToast();

  const handleBrandInfoSubmit = (data: BrandInfo) => {
    setBrandInfo(data);
    setStep(2); // Move to first keyword step
  };

  const handleKeywordsSubmit = (selectedKeywords: string[]) => {
    const updatedKeywords = [...allSelectedKeywords, ...selectedKeywords];
    setAllSelectedKeywords(updatedKeywords);
    
    // step is 2, 3, 4 for keywords. testSteps length is 3.
    if (step < testSteps.length + 1) {
      setStep(step + 1);
    } else {
      runAIAnalysis(updatedKeywords);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      // When going back from a keyword step to the previous one, remove the last set of keywords
      if (step > 2 && step <= testSteps.length + 1) {
        // The keywords from the previous step need to be removed.
        // `step - 3` corresponds to the config of the step we are going *back* to.
        const keywordsToRemoveCount = testSteps[step - 3].selections;
        // Find the starting index of the keywords for the current step.
        let startIndex = 0;
        for (let i = 0; i < step - 2; i++) {
          startIndex += testSteps[i].selections;
        }
        setAllSelectedKeywords(prev => prev.slice(0, startIndex));
      }
    }
  };

  const runAIAnalysis = async (finalKeywords: string[]) => {
    setStep(5); // Loading state
    if (!brandInfo) {
      toast({ title: "Error", description: "Brand information is missing.", variant: "destructive" });
      setStep(1);
      return;
    }

    try {
      const archetypeResult = await determineBrandArchetype({ keywords: finalKeywords });
      if (!archetypeResult || archetypeResult.archetypes.length === 0) {
        toast({ title: "Analysis Incomplete", description: "We couldn't determine your archetypes. Please try selecting keywords again.", variant: "destructive" });
        setStep(testSteps.length + 1); // Go back to last keyword step
        const lastKeywordSelectionCount = testSteps[testSteps.length-1].selections;
        setAllSelectedKeywords(allSelectedKeywords.slice(0, allSelectedKeywords.length - lastKeywordSelectionCount));
        return;
      }
      setArchetypes(archetypeResult.archetypes);

      const contentIdeasResult = await generateContentIdeas({
        brandName: brandInfo.brandName,
        dominantStyles: archetypeResult.archetypes,
      });
      setContentIdeas(contentIdeasResult);
      setStep(6);
    } catch (error) {
      console.error("AI analysis failed:", error);
      toast({ title: "An Error Occurred", description: "Something went wrong during the analysis. Please try again.", variant: "destructive" });
      setStep(testSteps.length + 1); // Go back to last keyword step
    }
  };
  
  const handleGenerateNewIdeas = async () => {
    if (!brandInfo || archetypes.length === 0) {
      toast({ title: "Error", description: "Brand information or archetypes are missing.", variant: "destructive" });
      return;
    }
    setIsGeneratingIdeas(true);
    try {
      const contentIdeasResult = await generateContentIdeas({
        brandName: brandInfo.brandName,
        dominantStyles: archetypes,
      });
      setContentIdeas(contentIdeasResult);
    } catch (error) {
      console.error("Failed to generate new content ideas:", error);
      toast({ title: "An Error Occurred", description: "Something went wrong while generating new ideas. Please try again.", variant: "destructive" });
    } finally {
      setIsGeneratingIdeas(false);
    }
  };

  const progressValue = useMemo(() => {
    if (step === 0) return 0;
    if (step === 6) return 100;
    // +1 for brand info step
    const totalSteps = testSteps.length + 1;
    // -1 because step starts at 1 for the form
    return ((step - 1) / totalSteps) * 100;
  }, [step]);
  
  const showIntro = step === 0;
  const showTestContainer = step > 0 && step < 6;
  const showResults = step === 6;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl flex-grow">
        <main className="flex flex-col items-center text-center py-8">
          <h1 className="text-3xl md:text-4xl font-headline font-bold mb-8">
            Eleva tu Marca
          </h1>
          <div className="w-full">
            {showIntro && <IntroSection onStart={() => setStep(1)} />}
            
            {showTestContainer && (
              <section id="test-section" className="py-12 md:py-20">
                <Card className="bg-card/80 p-6 sm:p-8 md:p-12 text-center rounded-2xl animate-fade-in">
                  <Progress value={progressValue} className="mb-8 h-2.5" />
                  {step === 1 && <StepBrandInfo onSubmit={handleBrandInfoSubmit} />}
                  {step >= 2 && step <= testSteps.length + 1 && (
                    <StepKeywords 
                      key={step} 
                      stepConfig={testSteps[step - 2]} 
                      onSubmit={handleKeywordsSubmit}
                      onBack={handleBack}
                    />
                  )}
                  {step === 5 && <LoadingSpinner />}
                </Card>
              </section>
            )}

            {showResults && brandInfo && (
              <>
                <ResultsSection 
                  brandName={brandInfo.brandName}
                  archetypes={archetypes}
                  contentIdeas={contentIdeas}
                  onGenerateNewIdeas={handleGenerateNewIdeas}
                  isGeneratingIdeas={isGeneratingIdeas}
                />
                <CtaSection />
              </>
            )}
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}
