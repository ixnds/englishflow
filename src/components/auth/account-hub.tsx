"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Flame,
  Plus,
  UserPlus,
  Users,
} from "lucide-react";
import { useAppState } from "@/components/providers/app-state-provider";
import { AVATAR_PRESETS } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { IosInstallHint } from "@/components/ui/ios-install-hint";
import { cn } from "@/lib/utils";

export function AccountHub() {
  const { profiles, selectAccount, createAccount } = useAppState();
  const [showCreate, setShowCreate] = useState(profiles.length === 0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatarIdx, setAvatarIdx] = useState(0);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    const preset = AVATAR_PRESETS[avatarIdx] ?? AVATAR_PRESETS[0];
    createAccount({
      name: trimmed,
      email: email.trim(),
      avatarEmoji: preset.emoji,
      avatarColor: preset.color,
    });
  };

  return (
    <div className="min-h-screen flex flex-col justify-center px-4 py-10 sm:px-6 max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="space-y-8"
      >
        {/* Friendly Brand Hero */}
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <BrandLogo size="lg" showWordmark={false} />
          </div>
          <div className="space-y-1.5">
            <Badge>Aprende inglés a tu ritmo · A0 a C2</Badge>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Bienvenido a{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
                EnglishFlow
              </span>
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
              Cada persona guarda su propio nivel, racha, frases y avance. Elige tu perfil para continuar o crea uno nuevo en 10 segundos.
            </p>
          </div>
        </div>

        <IosInstallHint />

        {/* Existing Profiles Grid */}
        {profiles.length > 0 && !showCreate && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Users className="h-4 w-4 text-emerald-500" />
                <span>¿Quién va a practicar hoy?</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCreate(true)}
              >
                <Plus className="h-3.5 w-3.5" />
                Nuevo perfil
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {profiles.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => selectAccount(p.id)}
                  className="group text-left rounded-2xl border border-slate-200 dark:border-[#1F2937] bg-white dark:bg-[#111827] p-5 hover:border-emerald-500/70 hover:-translate-y-0.5 transition-all cursor-pointer shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className="h-12 w-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 border border-white/10"
                        style={{ backgroundColor: `${p.avatarColor}22` }}
                      >
                        {p.avatarEmoji}
                      </div>
                      <div className="min-w-0">
                        <p className="text-base font-bold truncate group-hover:text-emerald-500 transition-colors">
                          {p.name || "Mi Perfil"}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                          <span className="text-emerald-500 font-semibold">
                            Nivel {p.level}
                          </span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <Flame className="h-3.5 w-3.5 text-amber-400" />
                            {p.streakDays}d
                          </span>
                          <span>·</span>
                          <span>{p.completedMissionIds.length}/5 hoy</span>
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-emerald-500 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Create New Profile Card */}
        {showCreate && (
          <Card className="border-emerald-500/30 shadow-lg">
            <CardContent className="p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <UserPlus className="h-5 w-5 text-emerald-500" />
                  <h2 className="text-lg font-bold">Crea tu perfil personal</h2>
                </div>
                {profiles.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowCreate(false)}
                    className="text-xs font-medium text-slate-500 hover:text-emerald-500 cursor-pointer"
                  >
                    Ver perfiles guardados ({profiles.length})
                  </button>
                )}
              </div>

              <form onSubmit={handleCreate} className="space-y-5">
                {/* Avatar Picker */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Elige tu ícono
                  </label>
                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                    {AVATAR_PRESETS.map((preset, idx) => {
                      const active = idx === avatarIdx;
                      return (
                        <button
                          key={preset.emoji}
                          type="button"
                          onClick={() => setAvatarIdx(idx)}
                          title={preset.label}
                          className={cn(
                            "h-12 rounded-xl border text-2xl flex items-center justify-center transition-all cursor-pointer",
                            active
                              ? "border-emerald-500 scale-105 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                              : "border-slate-200 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] hover:border-slate-400"
                          )}
                          style={
                            active
                              ? { backgroundColor: `${preset.color}25` }
                              : undefined
                          }
                        >
                          {preset.emoji}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name + Optional Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="profile-name"
                      className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      ¿Cómo te llamas? *
                    </label>
                    <input
                      id="profile-name"
                      type="text"
                      required
                      autoFocus
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. Sofía, Alex, Tomás..."
                      className="w-full h-12 rounded-xl border border-slate-300 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] px-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/60"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="profile-email"
                      className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Correo (opcional · para sincronizar luego)
                    </label>
                    <input
                      id="profile-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@correo.com"
                      className="w-full h-12 rounded-xl border border-slate-300 dark:border-[#1F2937] bg-slate-50 dark:bg-[#09090B] px-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/60"
                    />
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Empezar mi plan personalizado
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        <p className="text-center text-xs text-slate-500 dark:text-slate-500">
          Tu progreso se guarda automáticamente en este dispositivo y está listo para sincronizarse con tu cuenta en la nube.
        </p>
      </motion.div>
    </div>
  );
}
