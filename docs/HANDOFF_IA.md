# EnglishFlow — Protocolo de Handoff Multi-IA

Este archivo está diseñado para cualquier IA colaboradora (Antigravity, Claude, ChatGPT, Gemini, etc.) que continúe el proyecto **EnglishFlow** junto a Tomás.

## 1. Fuente de Verdad en Google Drive (`01_Proyectos`)
- **Carpeta Maestra de Proyectos (`01_Proyectos`):** `1gGd9EJC_1tKJlMn2XCKIrTs3k2KlKzGr`
- **Carpeta del Proyecto (`01_Proyectos/EnglishFlow`):** `1-AesQCZHZHu-9ETlVg4kUzs4BCe2tpb5`
- **Excel Maestro de Progreso y Cambios (`00_Progreso_y_Cambios_IA`):** `1UbZeuLq_LTBf0H_HbGfQQ42Ip65zjl2pT-bNeYxotH8`
  - Leer siempre `00_ESTADO_ACTUAL_IA` antes de escribir código.
  - Agregar una fila nueva en `01_CHANGELOG` al terminar cada sprint o cambio relevante.
  - Actualizar `02_BACKLOG_SPRINTS` con el estado real (`DONE`, `IN_PROGRESS`, `TODO`, `BLOCKED`).
- **Excel Maestro de Autorizaciones y Conexiones (`00_Autorizaciones_y_Conexiones_IA`):** `1HvIidTIfP0J46pwOS304OVfovZXMjDXb72mFh39rVjs`
  - Respetar las reglas de `00_REGLAS_DE_AUTORIZACION` (**prohibido borrar archivos/datos sin confirmación explícita**).
  - Revisar `01_CONEXIONES_Y_APIS` y agregar nuevas solicitudes en `02_SOLICITUDES_PENDIENTES` si falta alguna credencial o permiso.

## 2. Repositorio Local
- **Ruta:** `C:\Users\tomas\.gemini\antigravity\scratch\englishflow`
- **Comandos clave (Windows PowerShell):**
  - `npm.cmd run dev` — servidor de desarrollo local (`http://localhost:3000`)
  - `npm.cmd run typecheck` — validación TypeScript estricta
  - `npm.cmd run build` — build de producción Next.js

## 3. Estado al Cierre de Sprint 1 + UX v2
- **Completado y verificado E2E en navegador:**
  - Arquitectura base Next.js 15 App Router + TypeScript + Tailwind CSS v4 + Framer Motion + lucide-react.
  - Estética Calm-Tech Dark Mode First (`#09090B` / `#111827` / `#1F2937`) + Modo Claro limpio + `Plus Jakarta Sans` & `JetBrains Mono`.
  - **Sistema Multi-Cuenta (`AccountHub` + `/profile`):** cualquier persona (amigos, pareja) crea su perfil con avatar, guarda progreso independiente (nivel, racha, XP, medallas, frases personales y horario) y cambia de cuenta en 1 clic.
  - **Navegación persistente (`AppShell`):** barra superior en desktop + barra inferior móvil (`Inicio`, `Practicar`, `Horario`, `Mi Cuenta`), más botón visible **Volver al Dashboard** y selector rápido `M1–M5` dentro de cada misión.
  - **5 Misiones Interactivas con Audio Web Speech (`src/lib/speech.ts`):** M1 tarjetas SRS con pronunciación; M2 diálogo reproducible con velocidad `0.8x/1.0x`, subtítulos clicables y reto rápido; M3 constructor con validación y audio; M4 roleplay de voz en 3 turnos con consejos; M5 escritura en 3 vistas conectada a `/api/ai/writing` + modal de celebración con `+XP` y flujo a siguiente misión o Dashboard.
  - Endpoints base `/api/ai/writing`, `/api/ai/roleplay`, `/api/google/calendar` y esquema SQL `docs/supabase_schema.sql`.
- **Siguiente paso (Sprint 2):**
  - Conectar Supabase Auth + PostgreSQL real (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`) usando `docs/supabase_schema.sql`.
  - Reemplazar `src/lib/google/calendar-client.ts` por OAuth 2.0 real + Google Calendar Free/Busy API.
