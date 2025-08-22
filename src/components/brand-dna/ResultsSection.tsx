"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { universalStyles } from "@/lib/data";
import {
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts';
import { Loader2 } from 'lucide-react';


export type ContentIdea = {
  styleName: string;
  hook: string;
  storytelling: string;
};

type ResultsSectionProps = {
  brandName: string;
  archetypes: string[];
  contentIdeas: ContentIdea[];
  onGenerateNewIdeas: () => void;
  isGeneratingIdeas: boolean;
};

const titles = [
    '1ro - Arquetipo Dominante', 
    '2do - Arquetipo Complementario', 
    '3ro - Arquetipo Matizante'
];


export function ResultsSection({ brandName, archetypes, contentIdeas, onGenerateNewIdeas, isGeneratingIdeas }: ResultsSectionProps) {
  const [chartData, setChartData] = useState<{ name: string; value: number; fill: string; }[]>([]);

  useEffect(() => {
    // This check is to prevent hydration errors by ensuring Math.random() only runs on the client.
    if (typeof window !== 'undefined') {
      const data = archetypes.map((archetypeName, index) => {
          const styleData = universalStyles[archetypeName as keyof typeof universalStyles];
          let value;
          if (index === 0) value = Math.floor(Math.random() * 21) + 80; // 80-100
          else if (index === 1) value = Math.floor(Math.random() * 21) + 60; // 60-80
          else value = Math.floor(Math.random() * 21) + 40; // 40-60
          return {
            name: (index + 1).toString(),
            value: value,
            fill: styleData?.color || '#cccccc',
          };
        });
      setChartData(data);
    }
  }, [archetypes]);

  return (
    <section id="results-section" className="py-12 md:py-20 text-center animate-fade-in">
      <h2 className="text-3xl md:text-4xl font-headline font-bold mb-3">
        ¡El ADN de <span className="gradient-text">{brandName}</span> Revelado!
      </h2>
      <p className="text-lg text-foreground/80 mb-12">Tus 3 Arquetipos Universales de la Comunicación dominantes son:</p>
      
      <div className="space-y-12 max-w-4xl mx-auto">
        {archetypes.map((archetypeName, index) => {
          const styleData = universalStyles[archetypeName as keyof typeof universalStyles];
          const currentChartData = chartData[index] ? [chartData[index]] : [];
          if (!styleData) return null;

          return (
            <div key={archetypeName} className="flex flex-col md:flex-row items-center gap-8 text-left">
              <div className="w-full md:w-2/3">
                <h3 className="text-2xl md:text-3xl font-bold font-headline mb-2">
                    {titles[index]} - <span style={{color: styleData.color}}>{archetypeName}</span>
                </h3>
                <p className="font-semibold text-foreground/90 mb-2">Está ligado a un estilo {styleData.fashionStyle}.</p>
                <p className="text-base text-foreground/80" dangerouslySetInnerHTML={{ __html: styleData.meaning.replace('El cerebro de tu cliente se conecta con la', 'Te perciben como una marca que evoca') }}></p>
              </div>
              <div className="w-full md:w-1/3 h-48">
                 {chartData.length > 0 && (
                    <ResponsiveContainer width="100%" height="100%">
                        <RadialBarChart
                            innerRadius="80%"
                            outerRadius="100%"
                            barSize={12}
                            data={currentChartData}
                            startAngle={90}
                            endAngle={-270}
                        >
                            <PolarAngleAxis
                                type="number"
                                domain={[0, 100]}
                                angleAxisId={0}
                                tick={false}
                            />
                            <RadialBar
                                background={{ fill: '#404040' }}
                                dataKey="value"
                                cornerRadius={10}
                            />
                            <text
                                x="50%"
                                y="50%"
                                textAnchor="middle"
                                dominantBaseline="middle"
                                className="text-4xl font-bold fill-foreground"
                            >
                                {`${currentChartData[0]?.value || 0}%`}
                            </text>
                        </RadialBarChart>
                    </ResponsiveContainer>
                 )}
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-20">
        <h3 className="text-2xl md:text-3xl font-headline font-bold mb-3">Tu Contenido Estratégico Express</h3>
        <p className="text-lg text-foreground/80 max-w-3xl mx-auto mb-10">
          Ahora, traducimos esta esencia en contenido que convierte. Usa estas ideas como punto de partida para tus próximos Reels.
        </p>
        <div className="space-y-8 max-w-3xl mx-auto text-left">
          {contentIdeas.map((idea) => {
            const styleData = universalStyles[idea.styleName as keyof typeof universalStyles];
            if (!styleData) return null;
            return (
                <Card key={idea.styleName} className="shadow-lg border-accent/20 bg-card/50">
                <CardHeader>
                    <CardTitle className="text-xl font-bold font-headline" style={{color: styleData.color}}>Idea de Contenido para tu Arquetipo {idea.styleName}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                    <h5 className="font-semibold text-foreground/90 mb-1">Gancho Reptiliano (Hook)</h5>
                    <p className="text-foreground/80" dangerouslySetInnerHTML={{ __html: idea.hook.replace('Tu marca', `<strong>${brandName}</strong>`) }}></p>
                    </div>
                    <div>
                    <h5 className="font-semibold text-foreground/90 mb-1">Idea de Storytelling</h5>
                    <p className="text-foreground/80">{idea.storytelling}</p>
                    </div>
                </CardContent>
                </Card>
            )
          })}
        </div>
        <div className="mt-12 text-center">
            <Button
                onClick={onGenerateNewIdeas}
                disabled={isGeneratingIdeas}
                size="lg"
                className="bg-accent text-accent-foreground font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-accent/90 transition-transform transform hover:scale-105"
            >
                {isGeneratingIdeas ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generando...
                    </>
                ) : (
                    'Generar Nuevas Ideas'
                )}
            </Button>
        </div>
      </div>
    </section>
  );
}
