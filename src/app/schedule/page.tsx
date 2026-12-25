"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bell,
  CalendarCheck2,
  Check,
  Download,
  ExternalLink,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { useAppState } from "@/components/providers/app-state-provider";
import { connectGoogleCalendarMock } from "@/lib/google/calendar-client";
import {
  downloadDailyReminderICS,
  requestAppNotifications,
} from "@/lib/reminders";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const GOAL_OPTIONS: (15 | 30 | 60)[] = [15, 30, 60];

export default function SchedulePage() {
  const { profile, sessions, updateProfile } = useAppState();
  const [notifMsg, setNotifMsg] = useState<string | null>(null);
  const [icsDone, setIcsDone] = useState(false);
  const [syncingGoogle, setSyncingGoogle] = useState(false);

  const handleEnablePush = async () => {
    const res = await requestAppNotifications();
    updateProfile({ reminderChannel: "app_push" });
    if (res === "granted") setNotifMsg("Â¡Listo! Notificaciones de EnglishFlow activadas.");
    else if (res === "denied") setNotifMsg("El navegador bloqueÃ³ notificaciones â€” puedes usar el archivo .ics universal abajo.");
    else setNotifMsg("Recordatorio interno activado dentro de la app.");
  };

  const handleDownloadICS = () => {
    downloadDailyReminderICS({
      userName: profile.name,
      startTime: profile.preferredStartTime,
      durationMin: profile.dailyGoalMin,
    });
    updateProfile({ reminderChannel: "ics_manual" });
    setIcsDone(true);
  };

  const handleOptionalGoogleSync = async () => {
    setSyncingGoogle(true);
    try {
      await connectGoogleCalendarMock(
        profile.preferredStartTime,
        profile.expressMode ? 10 : profile.dailyGoalMin,
        profile.email
      );
      updateProfile({ calendarConnected: true });
    } finally {
      setSyncingGoogle(false);
    }
  };

  return (
    <AppShell>
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" />
              Volver al Inicio
            </Button>
          </Link>
          <Badge variant="sky">
            <ShieldCheck className="h-3.5 w-3.5" />
            {profile.streakFreezesLeft ?? 2} Escudos de racha
          </Badge>
        </div>

        <div className="space-y-1">
          <p className="text-xs font-mono uppercase tracking-wider text-fuchsia-500 font-semibold">
            Disciplina Propia Â· Sin cuentas externas obligatorias
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Tu HÃ¡bito y Recordatorios
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Elige tu meta diaria realista y cÃ³mo quieres que EnglishFlow te acompaÃ±e cada dÃ­a.
          </p>
        </div>

        {/* Native Reminder & Daily Goal Config */}
        <Card className="border-fuchsia-500/30">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">1. Tu Meta y Recordatorio Nativo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Meta diaria cÃ³moda
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {GOAL_OPTIONS.map((min) => (
                    <button
                      key={min}
                      type="button"
                      onClick={() => updateProfile({ dailyGoalMin: min })}
                      className={cn(
                        "h-11 rounded-xl border font-mono text-sm font-bold transition-colors cursor-pointer",
                        profile.dailyGoalMin === min
                          ? "border-fuchsia-500 bg-fuchsia-500 text-zinc-950"
                          : "border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] hover:border-fuchsia-500/50"
                      )}
                    >
                      {min} min
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="daily-time"
                  className="text-xs font-semibold text-slate-500 dark:text-slate-400"
                >
                  Hora ideal de prÃ¡ctica
                </label>
                <input
                  id="daily-time"
                  type="time"
                  value={profile.preferredStartTime}
                  onChange={(e) => updateProfile({ preferredStartTime: e.target.value })}
                  className="w-full h-11 rounded-xl border border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] px-3.5 font-mono text-sm"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Button onClick={handleEnablePush}>
                <Bell className="h-4 w-4" />
                Activar aviso de la app
              </Button>
              <Button variant="secondary" onClick={handleDownloadICS}>
                <Download className="h-4 w-4" />
                {icsDone
                  ? "Recordatorio .ics descargado âœ“"
                  : "Descargar evento diario (.ics universal)"}
              </Button>
            </div>

            {notifMsg && (
              <p className="text-xs font-medium text-fuchsia-500">{notifMsg}</p>
            )}
          </CardContent>
        </Card>

        {/* Upcoming Native Plan */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Tu plan de esta semana
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {sessions.map((s) => (
              <Card key={s.id}>
                <CardContent className="p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge>{s.dayLabel}</Badge>
                      <span className="font-mono text-sm font-bold">
                        {s.startTime} â€“ {s.endTime}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        Â· {s.title}
                      </span>
                    </div>
                  </div>
                  <Link href={s.deepLink}>
                    <Button variant="outline" size="sm">
                      Ir a practicar
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Optional Power-User Google Calendar Card */}
        <Card className="border-dashed">
          <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <CalendarCheck2 className="h-4 w-4 text-sky-400" />
                <h3 className="text-sm font-bold">
                  IntegraciÃ³n avanzada: Google Calendar
                </h3>
                <Badge variant="muted">100% Opcional</Badge>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Solo si deseas que EnglishFlow busque huecos libres automÃ¡ticamente en tu Google Calendar. Nunca es obligatorio para usar la app.
              </p>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={handleOptionalGoogleSync}
              disabled={syncingGoogle}
              className="shrink-0"
            >
              {syncingGoogle ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Conectando...
                </>
              ) : profile.calendarConnected ? (
                <>
                  <Check className="h-3.5 w-3.5 text-fuchsia-500" />
                  Conectado (Opcional)
                </>
              ) : (
                "Conectar (Opcional)"
              )}
            </Button>
          </CardContent>
        </Card>
      </main>
    </AppShell>
  );
}
