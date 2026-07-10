import { Sparkle } from "lucide-react";

/** Shirit i pafund që rrëshqet — duplikon përmbajtjen për loop të pandërprerë. */
export default function Marquee({ items }: { items: string[] }) {
  const Row = () => (
    <div className="marquee-track">
      {items.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className="px-8 font-serif text-2xl italic text-ink-soft md:text-4xl">
            {item}
          </span>
          <Sparkle size={16} className="text-pink" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee border-y border-line bg-bg-soft py-6">
      <div className="flex w-max">
        <Row />
        <Row />
      </div>
    </div>
  );
}
