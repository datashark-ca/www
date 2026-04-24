export default function Container({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`max-w-[1240px] mx-auto px-8 relative z-10 ${className}`}>
      {children}
    </div>
  );
}
