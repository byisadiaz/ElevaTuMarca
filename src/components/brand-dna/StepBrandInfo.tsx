"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { nicheData } from '@/lib/data';

const formSchema = z.object({
  brandName: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres." }),
  brandNiche: z.string({ required_error: "Por favor selecciona un nicho." }),
  brandProduct: z.string({ required_error: "Por favor selecciona un producto/servicio." }),
});

export type BrandInfo = z.infer<typeof formSchema>;

type StepBrandInfoProps = {
  onSubmit: (data: BrandInfo) => void;
};

export function StepBrandInfo({ onSubmit }: StepBrandInfoProps) {
  const [selectedNiche, setSelectedNiche] = useState('');
  const form = useForm<BrandInfo>({
    resolver: zodResolver(formSchema),
    defaultValues: { brandName: "" },
  });

  const niches = Object.keys(nicheData);
  const products = selectedNiche ? nicheData[selectedNiche as keyof typeof nicheData] : [];

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl md:text-4xl font-headline font-bold mb-3">Primero, cuéntanos sobre tu marca</h2>
      <p className="text-gray-600 mb-8">Esta información nos ayudará a personalizar tus resultados.</p>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="text-left max-w-lg mx-auto space-y-4">
          <FormField
            control={form.control}
            name="brandName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombre de tu Marca</FormLabel>
                <FormControl>
                  <Input placeholder="Ej: Aurora Estilo" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="brandNiche"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nicho o Sector</FormLabel>
                <Select onValueChange={(value) => {
                  field.onChange(value);
                  setSelectedNiche(value);
                  form.resetField("brandProduct");
                }} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona un sector..." />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {niches.map((niche) => (
                      <SelectItem key={niche} value={niche}>{niche}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="brandProduct"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tipo de Producto/Servicio</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value} disabled={!selectedNiche}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder={!selectedNiche ? "Selecciona primero un sector..." : "Selecciona un tipo..."} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {products.map((product) => (
                      <SelectItem key={product} value={product}>{product}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="text-center pt-4">
            <Button type="submit" size="lg" className="bg-accent text-accent-foreground font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-accent/90 transition-transform transform hover:scale-105">
              Siguiente Paso
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
