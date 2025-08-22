import { Button } from "@/components/ui/button";

type IntroSectionProps = {
  onStart: () => void;
};

export function IntroSection({ onStart }: IntroSectionProps) {
  return (
    <section id="intro" className="text-center py-12 md:py-16">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold leading-tight mb-4">
        ¿Tu Marca es <span className="gradient-text">Invisible o Inolvidable</span>?
      </h1>
      <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
        Esta Mini-Guía Express te revelará el{' '}
        <strong className="font-semibold">código secreto del ADN de tu marca</strong>:
        tu Estilo Universal. La clave para dejar de vender un producto y
        empezar a transmitir un significado que cautiva, posiciona y convierte.
      </p>
      <Button 
        size="lg"
        className="bg-primary text-primary-foreground font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-primary/90 transition-transform transform hover:scale-105"
        onClick={onStart}
      >
        Empezar mi Diagnóstico Express
      </Button>
    </section>
  );
}
