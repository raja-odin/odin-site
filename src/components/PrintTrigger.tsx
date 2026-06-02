"use client";

type PrintTriggerProps = {
  className?: string;
  children: React.ReactNode;
};

export default function PrintTrigger({ className, children }: PrintTriggerProps) {
  return (
    <button type="button" className={className} onClick={() => window.print()}>
      {children}
    </button>
  );
}
