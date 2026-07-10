import { site } from "@/lib/site";

/** Logoja "BlueGrid" — "Blue" në blu, "Grid" në rozë, konsistente kudo. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-serif text-xl font-bold tracking-tight md:text-2xl ${className}`}
    >
      <span className="text-blue">{site.brand.blue}</span>
      <span className="text-pink">{site.brand.pink}</span>
    </span>
  );
}
