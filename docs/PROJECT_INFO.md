# EnglishFlow — Documentación Maestra del Proyecto

Este archivo centraliza la **información del proyecto, estructura de carpetas, stack técnico, integraciones con Google, sistema de diseño UX/UI y el prompt inicial** para comenzar a desarrollar directamente en **Antigravity**.

---

## 1. Crear la carpeta del proyecto en tu PC (1 clic)

Abre tu terminal en la carpeta donde guardas tus proyectos y ejecuta el comando correspondiente a tu sistema operativo:

### En Windows (PowerShell)
```powershell
mkdir -p proyectos/englishflow/docs, proyectos/englishflow/src/app, proyectos/englishflow/src/components/ui, proyectos/englishflow/src/lib/google, proyectos/englishflow/src/lib/ai, proyectos/englishflow/src/types
```

### En Mac / Linux (Terminal)
```bash
mkdir -p proyectos/englishflow/{docs,src/{app,components/ui,lib/{google,ai},types}}
```

> **Tip:** Guarda este archivo dentro de `proyectos/englishflow/docs/PROJECT_INFO.md` (o en la raíz como `PROJECT_INFO.md`) para que Antigravity lo lea como contexto principal en cada sprint.

---

## 2. Estructura Recomendada del Proyecto

```text
proyectos/englishflow/
├── docs/
│   └── PROJECT_INFO.md          # Este documento (fuente de verdad)
├── src/
│   ├── app/
│   │   ├── (auth)/              # Google Sign-In + Onboarding (A0 vs Test)
│   │   ├── (dashboard)/         # Dashboard Bento + Radar + Modo Express
│   │   ├── mission/[id]/        # Focus Mode (Misiones 1 a 5)
│   │   ├── schedule/            # Centro de Horario y Google Calendar Sync
│   │   └── api/
│   │       ├── ai/              # Endpoints Gemini (Roleplay, Writing 3 vistas)
│   │       └── google/          # Endpoints Calendar, YouTube, Tasks y Drive
│   ├── components/
│   │   ├── ui/                  # Componentes shadcn/ui (Dark Mode First)
│   │   ├── dashboard/           # Bento cards, Radar chart, Streak widget
│   │   └── missions/            # Audio wave, Subtítulos clicables, SRS swipe
│   ├── lib/
│   │   ├── ai/                  # Prompts dinámicos por nivel (A0–C2)
│   │   ├── google/              # Clientes OAuth (Calendar, YouTube, Tasks, Drive)
│   │   └── supabase/            # Cliente DB y Auth
│   └── types/                   # Tipos TypeScript (CEFR, Tracks, Missions)
├── .env.local.example           # Plantilla de variables de entorno
└── package.json
```

---

## 3. Resumen Ejecutivo del Producto

* **Nombre de trabajo:** EnglishFlow
* **Propósito:** Plataforma autónoma e interactiva para aprender inglés desde **0 absoluto (A0)** hasta **fluidez funcional en 120 días (B2)** y continuar escalando hasta **maestría profesional y nativa (C1–C2)**.
* **Diferenciador clave:** No es una app aislada. Se adapta al nivel real del usuario, se integra con su **Google Calendar** para proteger su horario con alarmas inteligentes y usa **IA + contenido real de YouTube** para evitar el aburrimiento.

### Progresión de Niveles (6 Fases)
1. **Fase 1 (A0 → A1 | Días 1–30):** Supervivencia, fonética base, Top 300 frases, verbo *to be* y presente simple.
2. **Fase 2 (A1 → A2 | Días 31–60):** Pasado, futuro, preguntas fluidas, *listening* guiado y *shadowing*.
3. **Fase 3 (A2 → B1 | Días 61–90):** Fluidez cotidiana, *phrasal verbs*, slang básico y comprensión sin español.
4. **Fase 4 (B1 → B2 | Días 91–120):** Autonomía real, velocidad nativa, debates y roleplays complejos.
5. **Fase 5 (B2 → C1 | Días 121–165):** Dominio profesional, entrevistas, negociación y redacción ejecutiva.
6. **Fase 6 (C1 → C2 | Días 166–210+):** Maestría nativa, slang regional (Canadá/Norteamérica), humor y matices.

### Rutas Paralelas (*Skill Tracks*)
* **Social & Slang Local** | **Laboral & Carrera** | **Vida en el Extranjero**

---

## 4. Rutina Diaria (60 min divididos en 5 Misiones + Modo Express)

1. **Misión 1 (8 min):** Warm-up SRS (vocabulario visual en A0–A2; *phrasal verbs*, slang y *Friction Log* en B1–C2).
2. **Misión 2 (15 min):** Listening Interactivo (micro-diálogos con subtítulos clicables en A0–A2; clips de YouTube reales en B1–C2).
3. **Misión 3 (10 min):** Pattern & Nuance Builder (bloques arrastrables en A0–A2; transformador de tono Casual/Profesional en B1–C2).
4. **Misión 4 (15 min):** Speaking & Shadowing Lab (onda de audio en vivo + Roleplay adaptativo con IA).
5. **Misión 5 (12 min):** Writing & Tone Lab (feedback en 3 vistas: *Corrección* / *Nativo Casual* / *Profesional*).
* **Modo Express (10 min):** Activable en días pesados para mantener la racha sin estrés.
* **Boss Fight Semanal:** Reto por voz de 2–3 minutos cada 7 días.

---

## 5. Ecosistema de Conexiones con Google

| Servicio Google | Función en la App |
| :--- | :--- |
| **Google Auth (OAuth 2.0)** | Login en 1 clic con permisos granulares. |
| **Google Calendar API** | Detección de huecos libres (*Free/Busy*), agendado inteligente, alarmas con Deep Link directo a la misión y sincronización bidireccional. |
| **YouTube Data API v3** | Clips reales filtrados por nivel para *Listening* y *Shadowing* + playlists de inmersión. |
| **Google Tasks / Keep** | Captura rápida del *Friction Log* (frases de la calle/trabajo) convertidas automáticamente en tarjetas SRS. |
| **Google Drive / Docs** | Exportación automática de *Cheat Sheets* mensuales y comparativas del *Writing Lab*. |
| **Gemini API + Cloud Voice** | Tutor IA adaptativo (JSON estricto) + voces humanas Neural2 y transcripción de pronunciación. |

---

## 6. Estándares de Diseño UX/UI (Alta Calidad)

* **Estética:** *Calm-Tech, Dark Mode First* (`#09090B` fondo base, `#111827` tarjetas, bordes `#1F2937` de `1px`) + Modo Claro limpio.
* **Tipografía:** `Plus Jakarta Sans` / `Inter` para interfaz y `JetBrains Mono` para fonética y correcciones (*diffs*).
* **Principios UX:**
  * *Zero-Decision Dashboard:* Al abrir, una sola acción principal clara (*"Siguiente misión"*).
  * *Focus Mode:* Sin distracciones dentro de cada misión.
  * *Mobile-First:* Botones táctiles (`>= 44px`), tarjetas SRS con *swipe* y micro-interacciones fluidas con **Framer Motion**.

---

## 7. Stack Técnico y Variables de Entorno

* **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS, `shadcn/ui`, `Framer Motion`, `lucide-react`.
* **Backend & DB:** Supabase (PostgreSQL + Google OAuth).
* **APIs:** `googleapis`, `@google/genai`.

### Plantilla `.env.local.example`
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# Google OAuth & APIs (Calendar, YouTube, Tasks, Drive)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
YOUTUBE_API_KEY=

# Gemini AI
GEMINI_API_KEY=
```
