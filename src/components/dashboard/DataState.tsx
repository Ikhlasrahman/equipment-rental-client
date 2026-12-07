// Shared loading / error / empty states for dashboard tables
export function LoadingRows() {
  return (
    <div className="space-y-3" aria-label="Loading">
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="h-16 animate-pulse rounded-2xl bg-white/70" />
      ))}
    </div>
  );
}

export function ErrorBox({ message }: { message: string }) {
  return <p className="rounded-2xl bg-red-50 p-5 text-destructive">{message}</p>;
}

export function EmptyBox({ children }: { children: React.ReactNode }) {
  return <div className="rounded-3xl bg-white/70 p-10 text-center text-muted-foreground">{children}</div>;
}

export function TableCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-3xl bg-white p-4 shadow-[0_24px_60px_rgba(79,91,219,.08)] ring-1 ring-primary/10">
      {children}
    </div>
  );
}
