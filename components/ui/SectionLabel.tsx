export default function SectionLabel({
  number,
  children,
}: {
  number?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="font-mono text-[11px] font-medium text-fg-muted tracking-[0.12em] uppercase mb-5">
      <span className="text-accent">//</span>{' '}
      {number && <>{number} &mdash; </>}
      {children}
    </div>
  );
}
