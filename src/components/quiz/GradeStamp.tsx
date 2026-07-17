function gradeFor(pct: number): string {
  if (pct === 100) return "A+";
  if (pct >= 90) return "A";
  if (pct >= 80) return "B";
  if (pct >= 70) return "C";
  if (pct >= 60) return "D";
  return "F";
}

export function GradeStamp({ correct, total }: { correct: number; total: number }) {
  const pct = total === 0 ? 0 : Math.round((correct / total) * 100);
  return (
    <div className="grade-stamp animate-stamp flex h-28 w-28 shrink-0 flex-col items-center justify-center">
      <span className="font-display text-3xl font-bold leading-none">{gradeFor(pct)}</span>
      <span className="font-mono-ui mt-1 text-[11px]">{pct}%</span>
    </div>
  );
}
