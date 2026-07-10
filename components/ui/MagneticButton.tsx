"use client";

import { useRef, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  external?: boolean;
  strength?: number;
};

/** Buton "magnetik" — tërhiqet lehtë drejt kursorit. */
export default function MagneticButton({
  children,
  href,
  onClick,
  className = "",
  external,
  strength = 0.4,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = usePrefersReducedMotion();

  const setRef = (el: HTMLElement | null) => {
    ref.current = el;
  };

  const onMove = (e: React.MouseEvent) => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  const style = { transition: "transform 0.35s cubic-bezier(0.16,1,0.3,1)" } as const;
  const cls = `${className} will-change-transform`;

  if (href) {
    return (
      <a
        ref={setRef}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onClick={onClick}
        onMouseMove={onMove}
        onMouseLeave={reset}
        className={cls}
        style={style}
      >
        {children}
      </a>
    );
  }
  return (
    <button
      ref={setRef}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={cls}
      style={style}
    >
      {children}
    </button>
  );
}
