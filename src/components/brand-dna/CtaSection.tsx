"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export function CtaSection() {
  return (
    <section id="cta-section" className="py-12 md:py-20 text-center border-t animate-fade-in">
      <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">
        El Siguiente Paso: Eleva Tu Marca a Otro Nivel
      </h2>
      <p className="text-lg text-muted-foreground font-medium max-w-3xl mx-auto mb-10">
        El entrenamiento gratuito <strong className="gradient-text">'Eleva Tu Marca'</strong> es el siguiente paso lógico para construir una marca con impacto, ventas consistentes y clientes premium.
      </p>
      <Button
        size="lg"
        className="bg-primary text-primary-foreground font-bold py-4 px-10 rounded-lg shadow-lg hover:bg-primary/90 transition-transform transform hover:scale-105 animate-pulse"
        asChild
      >
        <a href="https://chat.whatsapp.com/Bxgw7rnYBHADw2GooGnqpw?mode=ems_copy_t">Unete GRATIS a la comunidad 'Eleva Tu Marca'</a>
      </Button>
      <p className="text-sm text-muted-foreground mt-4 max-w-md mx-auto">
        Asegura tu cupo ahora para que no te quedes por fuera. El entrenamiento es gratuito pero los cupos son limitados.
      </p>
    </section>
  );
}
