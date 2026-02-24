🏆 OrbitCup: Plataforma Inteligente de Gestión de Torneos
<div align="center"> <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" /> <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" /> <img src="https://img.shields.io/badge/Supabase-181818?style=for-the-badge&logo=supabase&logoColor=3ECF8E" /> <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" /> <img src="https://img.shields.io/badge/jsPDF-FF6F00?style=for-the-badge" /> </div>
📖 Descripción del Proyecto

OrbitCup es una plataforma integral de gestión de torneos de fútbol diseñada para predios deportivos que requieren administración logística eficiente, automatización y control disciplinario.

El sistema incorpora una lógica inteligente de generación de fixtures basada en capacidad real de cancha, optimizando cada jornada deportiva.

[!IMPORTANT]
OrbitCup automatiza la planificación deportiva, reduce errores humanos y maximiza la ocupación de canchas.

📸 Vista Previa (Screenshots)
<div align="center"> <img src="https://via.placeholder.com/800x400?text=OrbitCup+Dashboard+Premium" alt="Dashboard Preview" width="800"> <p><i>Dashboard principal con grilla de disponibilidad general y gestión de torneos.</i></p> </div>
🚀 Funcionalidades Clave

📅 Auto-Fixture Inteligente

Sistema de Saturación de Sábados (25 partidos por jornada)

5 canchas × 5 horarios

Detección automática de colisiones

Continuación sin eliminar partidos ya programados

⚽ Tablas Automáticas

Cálculo dinámico de puntos

Diferencia de gol

Estadísticas en tiempo real

🚫 Sistema Disciplinario

3 amarillas = 1 fecha

1 roja = 2 fechas

Suspensiones automáticas

📄 Boletines Oficiales

Generación automática en PDF

Branding institucional integrado

🔐 Seguridad Avanzada

Roles: Super Admin / Admin

Row Level Security (RLS) en Supabase

Lógica crítica gestionada en base de datos

🏗️ Arquitectura
Capa	Tecnología
Frontend	React + Vite + TypeScript
Estilos	CSS modular (Glassmorphism + Dark UI)
Backend	Supabase (PostgreSQL)
Automatización	Triggers + RPC
Documentos	jsPDF

La arquitectura prioriza integridad de datos, escalabilidad y rendimiento.

⚙️ Configuración del Entorno
git clone https://github.com/TU-USUARIO/orbitcup.git
cd orbitcup
npm install
npm run dev

Crear archivo .env.local:

VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_ANON_KEY=tu_clave_publica
👨‍💻 Autor

Desarrollado con ❤️ por Juan Pablo Carmona.

<p align="center"> 🚀 In Orbit with JP <br/> OrbitCup © 2026 — Tecnología aplicada a la gestión deportiva </p>
