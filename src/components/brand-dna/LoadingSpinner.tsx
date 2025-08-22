export function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 min-h-[300px] animate-fade-in">
      <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      <h2 className="text-2xl font-headline font-bold text-primary">Analizando el ADN de tu marca...</h2>
      <p className="text-gray-600">Esto puede tardar unos segundos.</p>
    </div>
  );
}
