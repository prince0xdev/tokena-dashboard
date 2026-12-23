import { fill } from "@/lib/i18n/fill";
import { useText } from "@/lib/i18n/text";

export function Progress({ step, count }: { step: number; count: number }) {
  const texts = useText().t.auth;
  return (
    <div
      role="progressbar"
      aria-label={texts.questions}
      aria-valuemin={1}
      aria-valuemax={count}
      aria-valuenow={step + 1}
      aria-valuetext={fill(texts.question, { number: step + 1, count })}
      className="h-2 w-52 overflow-hidden rounded-full bg-default max-md:order-last max-md:w-full"
    >
      <div
        className="h-full rounded-full bg-accent transition-[width] duration-300"
        style={{ width: `${((step + 1) / count) * 100}%` }}
      />
    </div>
  );
}
