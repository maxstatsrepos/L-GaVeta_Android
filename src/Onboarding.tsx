import { useState } from "react";
import { ChevronRight, ShoppingCart, Package, ShieldCheck, WifiOff, Wallet, FileArchive, Check } from "lucide-react";
import { BRAND_NAME } from "./lib/constants";

const ONBOARDING_KEY = "lgaveta-onboarding-v1";

export function hasSeenOnboarding(): boolean {
  try {
    return localStorage.getItem(ONBOARDING_KEY) === "done";
  } catch {
    return false;
  }
}

export function markOnboardingSeen(): void {
  try {
    localStorage.setItem(ONBOARDING_KEY, "done");
  } catch {
    // ignore
  }
}

const slides = [
  {
    icon: ShoppingCart,
    title: "Cobra rapido, sin internet",
    description: "Agrega productos, cobra en efectivo o transferencia y calcula el vuelto automaticamente. Todo funciona aunque no tengas conexion.",
    accent: "Caja rapida",
  },
  {
    icon: Package,
    title: "Controla tu inventario",
    description: "Lleva el stock, el costo y el precio de venta de cada producto. La app te avisa cuando queda poco.",
    accent: "Inventario",
  },
  {
    icon: Wallet,
    title: "Cierra la caja con confianza",
    description: "Abre turnos con fondo inicial, registra ventas y cierra con conteo ciego. Guarda una copia de respaldo cuando quieras.",
    accent: "Turnos y respaldo",
  },
];

export function Onboarding({ onDone }: { onDone: () => void }) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const Icon = slide.icon;
  const isLast = index === slides.length - 1;

  function next() {
    if (isLast) {
      markOnboardingSeen();
      onDone();
      return;
    }
    setIndex((current) => Math.min(current + 1, slides.length - 1));
  }

  function skip() {
    markOnboardingSeen();
    onDone();
  }

  return (
    <div className="onboarding">
      <div className="onboarding-top">
        <span className="onboarding-brand">{BRAND_NAME}</span>
        {!isLast && (
          <button className="onboarding-skip" onClick={skip}>
            Saltar
          </button>
        )}
      </div>

      <div className="onboarding-body">
        <div className="onboarding-icon">
          <Icon size={48} strokeWidth={1.6} />
        </div>
        <span className="onboarding-accent">{slide.accent}</span>
        <h1>{slide.title}</h1>
        <p>{slide.description}</p>

        <div className="onboarding-features">
          <span><Check size={14} /> Sin internet</span>
          <span><Check size={14} /> Datos en tu dispositivo</span>
          <span><Check size={14} /> Respaldos JSON</span>
        </div>
      </div>

      <div className="onboarding-footer">
        <div className="onboarding-dots" aria-label="Progreso">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`onboarding-dot${i === index ? " onboarding-dot-active" : ""}`}
              onClick={() => setIndex(i)}
              aria-label={`Ir al paso ${i + 1}`}
            />
          ))}
        </div>

        <button className="button button-dark button-wide onboarding-next" onClick={next}>
          {isLast ? "Entrar a L´GaVeta" : "Siguiente"}
          {isLast ? <Check size={18} /> : <ChevronRight size={18} />}
        </button>
      </div>
    </div>
  );
}
