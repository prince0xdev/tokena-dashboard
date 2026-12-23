export function Progress({ step, count }: { step: number; count: number }) {
  return (
    <div
      role="progressbar"
      aria-label="Questions"
      aria-valuemin={1}
      aria-valuemax={count}
      aria-valuenow={step + 1}
      aria-valuetext={`Question ${step + 1} of ${count}`}
      className="h-2 w-52 overflow-hidden rounded-full bg-default max-md:order-last max-md:w-full"
    >
      <div
        className="h-full rounded-full bg-accent transition-[width] duration-300"
        style={{ width: `${((step + 1) / count) * 100}%` }}
      />
    </div>
  );
}
