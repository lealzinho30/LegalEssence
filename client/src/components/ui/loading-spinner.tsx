export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="text-[hsl(var(--dark-brown))]/60">
        Carregando...
      </div>
    </div>
  );
}