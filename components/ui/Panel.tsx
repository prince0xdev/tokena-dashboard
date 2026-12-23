interface Props {
  title?: string;
  action?: React.ReactNode;
  id?: string;
  className?: string;
  children: React.ReactNode;
}

/** A block of a page: a thin border, a title and an optional action on the right. */
export function Panel({ title, action, id, className = "", children }: Props) {
  return (
    <section id={id} aria-label={title} className={`rounded-lg border border-border p-4 ${className}`}>
      {(title || action) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
