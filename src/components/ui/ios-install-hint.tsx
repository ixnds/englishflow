"use client";

import React, { useEffect, useState } from "react";
import { Share, Smartphone, X } from "lucide-react";

export function IosInstallHint() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const dismissed = window.localStorage.getItem("ef_ios_hint_dismissed");
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((window.navigator as unknown as { standalone?: boolean }).standalone);
    if (!dismissed && !isStandalone) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  return (
    <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.07] px-4 py-3 flex items-start justify-between gap-3 text-xs">
      <div className="flex items-start gap-2.5">
        <Smartphone className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <p className="font-bold text-slate-900 dark:text-slate-100">
            Úsala como App en tu iPhone (Atajo iOS)
          </p>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Abre esta página en <strong>Safari</strong>, toca{" "}
            <span className="inline-flex items-center gap-0.5 font-semibold text-emerald-500">
              <Share className="h-3 w-3" /> Compartir
            </span>{" "}
            y elige <strong>&ldquo;Agregar a inicio&rdquo;</strong> para abrirla a pantalla completa sin barras del navegador.
          </p>
        </div>
      </div>
      <button
        type="button"
        aria-label="Cerrar aviso"
        onClick={() => {
          window.localStorage.setItem("ef_ios_hint_dismissed", "1");
          setVisible(false);
        }}
        className="p-1 text-slate-400 hover:text-slate-200 cursor-pointer shrink-0"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
