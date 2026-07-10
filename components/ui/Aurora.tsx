/** Sfond aurora — blob gradientësh të markës që lëvizin ngadalë. */
export default function Aurora({ className = "" }: { className?: string }) {
  return (
    <div className={`aurora ${className}`} aria-hidden="true">
      <div
        className="aurora-blob"
        style={{
          top: "-10%",
          left: "10%",
          width: "42vw",
          height: "42vw",
          background: "radial-gradient(circle, rgba(61,99,255,0.55), transparent 62%)",
          animation: "auroraA 18s ease-in-out infinite",
        }}
      />
      <div
        className="aurora-blob"
        style={{
          top: "20%",
          right: "6%",
          width: "34vw",
          height: "34vw",
          background: "radial-gradient(circle, rgba(255,61,139,0.5), transparent 62%)",
          animation: "auroraB 22s ease-in-out infinite",
        }}
      />
      <div
        className="aurora-blob"
        style={{
          bottom: "-12%",
          left: "34%",
          width: "30vw",
          height: "30vw",
          background: "radial-gradient(circle, rgba(110,140,255,0.4), transparent 60%)",
          animation: "auroraA 26s ease-in-out infinite reverse",
        }}
      />
    </div>
  );
}
