export function LoadingPage() {
  return (
    <div
      data-testid="loading"
      className="flex space-x-2 justify-center items-center bg-bg-primary/5 fixed inset-0 z-[100] backdrop-blur-lg"
    >
      <span className="sr-only">Loading...</span>
      <div className="h-8 w-8 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
      <div className="h-8 w-8 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
      <div className="h-8 w-8 bg-primary rounded-full animate-bounce"></div>
    </div>
  );
}
export function LoadingContentPage() {
  return (
    <div
      data-testid="loading"
      className="flex gap-2 justify-center items-center h-screen w-screen z-[100] bg-red-500"
    >
      <span className="sr-only">Loading...</span>
      <div className="h-8 w-8 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
      <div className="h-8 w-8 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
      <div className="h-8 w-8 bg-primary rounded-full animate-bounce"></div>
    </div>
  );
}
