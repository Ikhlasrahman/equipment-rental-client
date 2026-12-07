// The same heading block on every dashboard page
type Props = {
  title: string;
  accent: string; // the word shown in italic blue
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
};

export function DashboardPage({ title, accent, description, action, children }: Props) {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl leading-tight md:text-5xl">
            {title} <em className="text-primary">{accent}</em>
          </h1>
          {description && <p className="mt-2 text-muted-foreground">{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}
