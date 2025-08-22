import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { universalStyles } from "@/lib/data";

export type ContentIdea = {
  styleName: string;
  hook: string;
  storytelling: string;
};

type ResultsSectionProps = {
  brandName: string;
  archetypes: string[];
  contentIdeas: ContentIdea[];
};

export function ResultsSection({ brandName, archetypes, contentIdeas }: ResultsSectionProps) {
  const titles = ['Estilo Primario', 'Estilo Secundario', 'Estilo Terciario'];

  return (
    <section id="results-section" className="py-12 md:py-20 text-center animate-fade-in">
      <h2 className="text-3xl md:text-4xl font-headline font-bold mb-3">
        ¡El ADN de <span className="gradient-text">{brandName}</span> Revelado!
      </h2>
      <p className="text-lg text-gray-600 mb-8">Tus 3 Estilos Universales dominantes son:</p>
      
      <div className="space-y-8 max-w-3xl mx-auto">
        {archetypes.map((styleName, index) => {
          const styleData = universalStyles[styleName as keyof typeof universalStyles];
          if (!styleData) return null;
          return (
            <Card key={styleName} className="text-left shadow-lg border-primary/20">
              <CardHeader>
                <p className="text-sm uppercase tracking-widest text-gray-500 mb-2">{titles[index]}</p>
                <CardTitle className="text-2xl md:text-3xl font-bold text-primary font-headline">{styleName}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-gray-700" dangerouslySetInnerHTML={{ __html: styleData.meaning }}></p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="mt-16">
        <h3 className="text-2xl md:text-3xl font-headline font-bold mb-3">Tu Contenido Estratégico Express</h3>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-10">
          Ahora, traducimos esta esencia en contenido que convierte. Usa estas ideas como punto de partida para tus próximos Reels.
        </p>
        <div className="space-y-8 max-w-3xl mx-auto text-left">
          {contentIdeas.map((idea) => (
            <Card key={idea.styleName} className="shadow-lg border-accent/20">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-accent font-headline">Idea para tu Estilo {idea.styleName.split('/')[0]}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h5 className="font-semibold text-gray-800 mb-1">Gancho Reptiliano (Hook)</h5>
                  <p className="text-gray-600" dangerouslySetInnerHTML={{ __html: idea.hook.replace('Tu marca', `<strong>${brandName}</strong>`) }}></p>
                </div>
                <div>
                  <h5 className="font-semibold text-gray-800 mb-1">Idea de Storytelling</h5>
                  <p className="text-gray-600">{idea.storytelling}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
