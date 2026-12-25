# EnglishFlow — Arquitectura de Producto, Base de Datos y Acceso Multi-Usuario

## 1. Dónde vive el proyecto hoy y cómo se publica
- **Código fuente local (PC):** `C:\Users\tomas\.gemini\antigravity\scratch\englishflow`
- **Respaldo de documentación y control multi-IA (Google Drive):** `01_Proyectos/EnglishFlow` (`1-AesQCZHZHu-9ETlVg4kUzs4BCe2tpb5`) + Excels maestros en `01_Proyectos`.
- **Cómo accederán pareja, familia, amigos y público (Sprint 2):**
  1. Subimos el repositorio a **GitHub** (control de versiones seguro).
  2. Desplegamos gratis/escalable en **Vercel** o **Railway** → obtienes una URL pública HTTPS (ej. `https://englishflow.app`) accesible desde cualquier iPhone, Android o PC.
  3. Activamos **PWA (Progressive Web App)** para instalarla como app en la pantalla de inicio del celular sin pagar tiendas de apps.

## 2. Base de Datos y Cuentas (Supabase PostgreSQL)
- **Hoy (Sprint 1):** Perfiles independientes guardados en `localStorage` del navegador para probar el producto sin fricción.
- **Sprint 2 (Nube):** **Supabase Auth + PostgreSQL** (`docs/supabase_schema.sql`):
  - Registro sencillo con **correo y contraseña**, **Magic Link** o **Google (opcional)** — nadie está obligado a usar cuenta Google.
  - Tablas con seguridad **Row Level Security (RLS)**: `user_profiles` (nivel, habilidades, reporte diagnóstico, metas, escudos de racha), `srs_cards` (tarjetas personales con repetición espaciada), `mission_completions` (historial y rachas reales) y `study_circles` (grupos privados con código de invitación para practicar con pareja/amigos).

## 3. Disciplina y Motivación sin Apps Externas Obligatorias
- **Integraciones de Google = 100% opcionales.** Ningún usuario necesita conectar Google Calendar, Tasks ni Drive para recibir motivación o recordatorios.
- **Sistema nativo de disciplina:**
  - Metas diarias realistas: **15m / 30m / 60m** + **Modo Express (10m)** para días pesados.
  - **Notificaciones nativas de la app** (Web Push / PWA) + **descarga `.ics` universal** (1 clic para Apple Calendar, Outlook, Android o Google sin OAuth).
  - **2 Escudos de Racha semanales** para que un día imprevisto no destruya la motivación.
  - Medallas desbloqueables, celebración inmediata al terminar cada misión y círculos de práctica acompañados.

## 4. Pedagogía para Hispanohablantes (A0 → C2)
- **Diagnóstico calibrado de 10 preguntas en 5 habilidades** (`src/lib/placement-engine.ts`): incluye **audio real de escucha** y trampas específicas de transferencia español→inglés (`I am 28` vs `I have`, falsos amigos `actually`/`realize`/`embarrassed`, sujeto implícito `It's raining`, auxiliar `did`, `have known since`, cortesía natural `Could I get`).
- **Priorización inteligente:** el Dashboard identifica los **2 puntos débiles prioritarios** y las **2 fortalezas**, destacando qué misión entrena hoy el punto débil.
- **Currículo real en 3 niveles (`src/lib/curriculum.ts`):** Inicial (`A0–A1`), Intermedio (`A2–B1`) y Avanzado (`B2–C2`) en las 5 misiones con alertas explícitas de *"Ojo hispanohablante"* y consejos de pronunciación (`th`, `h`, `s` líquida, `-ed`, contracciones).
