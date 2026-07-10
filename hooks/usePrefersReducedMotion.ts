"use client";

import { useEffect, useState } from "react";

/**
 * Kthen `true` nëse përdoruesi ka aktivizuar "reduce motion".
 * Përdoret për të hequr parallax/3D-tilt dhe për të mbajtur vetëm fade të thjeshtë.
 */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
