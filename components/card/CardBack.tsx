import type { PaymentCard } from "@/lib/demo/types";

/** The back of the card: the magnetic stripe and the numbers. */
export function CardBack({ card, isVisible }: { card: PaymentCard; isVisible: boolean }) {
  const facts = [
    ["Expires", isVisible ? card.expires : "••/••"],
    ["CVC", isVisible ? card.code : "•••"],
  ];
  return (
    <>
      <div aria-hidden="true" className="card-stripe absolute inset-x-0 top-[9%] h-[19%]" />
      <div className="card-raised absolute inset-0 flex flex-col justify-end gap-[4cqw] p-[6cqw]">
        <p className="text-[6.6cqw] leading-none font-semibold whitespace-nowrap">
          {isVisible ? card.number : "•••• •••• •••• ••••"}
        </p>
        <dl className="flex gap-[8cqw]">
          {facts.map(([name, value]) => (
            <div key={name}>
              <dt className="text-[3.2cqw] opacity-80">{name}</dt>
              <dd className="text-[4.8cqw] leading-tight font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="text-[2.7cqw] opacity-80">Example card. It cannot pay for anything real.</p>
      </div>
    </>
  );
}
