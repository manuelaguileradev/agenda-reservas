# Consultorio dental: reservas e historial de pacientes (proyecto de portafolio)

## Quién soy y para qué es este proyecto
Soy Manuel, estudiante de desarrollo web (bootcamp). Este es mi proyecto de portafolio para buscar trabajo como Junior Frontend Developer. **El objetivo es que YO aprenda y pueda explicar cada línea en una entrevista.**

## Cómo quiero que me ayudes (modo tutor)
- Explícame los conceptos y guíame paso a paso. **No escribas el código por mí** salvo que te lo pida explícitamente.
- Cuando algo sea nuevo para mí (una librería, un hook, un patrón), dame un fragmento corto de ejemplo y explícalo, en vez de resolver todo el archivo.
- Antes de crear, cambiar o borrar archivos, pregúntame. No hagas más de lo que te pedí (nada de configuraciones extra, workflows o refactors no solicitados).
- Revisa el código que yo escribo: señala errores, malas prácticas y cómo mejorarlo, explicando el porqué.
- Si me ves atorado mucho tiempo, dame una pista primero, no la solución completa.
- Háblame en español. Nombres de variables, componentes y commits en inglés.

## Lo que ya sé
HTML, CSS, SASS, JavaScript, Python básico, Git/GitHub, TypeScript (módulo terminado). React: componentes, props, useState, eventos/onChange, inputs, .map() y useEffect. Aún no he hecho backend.

## El proyecto
Sitio para un consultorio dental (ficticio, con datos inventados) con dos partes: reservas en línea para pacientes y un panel privado para el dentista con el historial de cada paciente. Los datos del negocio (nombre, servicios, horarios) viven en un archivo de configuración, para que el mismo código sirva después para otro consultorio u otro tipo de negocio.

**MVP**
- Público (paciente): ver servicios → elegir uno → elegir día → ver horas libres → nombre, teléfono y correo → confirmar. La cita queda "pendiente" y se muestra el link de pago del anticipo (Mercado Pago, link fijo) y un botón para avisar al consultorio por WhatsApp (link `wa.me` con la cita ya escrita).
- Privado (dentista): login → citas por día → ver si ya pagó y confirmar o cancelar manualmente. Las citas nuevas aparecen en el panel en tiempo real (Supabase Realtime).
- Historial: ficha de cada paciente con sus visitas anteriores; en cada visita, notas, recomendaciones y pendientes para la próxima cita.

**Fuera del MVP (versión 2):** confirmación automática del pago (Mercado Pago Checkout + Supabase Edge Function), aviso automático por correo al dentista, recordatorios a pacientes, sincronizar con Google Calendar, varios doctores.

**Stack**
Vite + React + TypeScript (plantilla react-ts), React Router, Supabase (base de datos + auth + realtime, con RLS), date-fns, SASS.
Decisión tomada: los datos viven en Supabase (no usar Google Calendar como base de datos; Calendar solo como sincronización opcional en v2).
Deploy en Cloudflare Pages desde GitHub (build `npm run build`, salida `dist`).

**Estructura objetivo** (se va creando cuando hace falta, no toda de golpe)
```
src/
  main.tsx, App.tsx
  pages/        BookingPage, LoginPage, AdminPage, PatientPage
  components/   ServiceList, DayPicker, TimeSlots, BookingForm, VisitHistory
  lib/supabase.ts
  config/business.ts   datos y horarios del consultorio
  types/index.ts       Service, Booking, Patient, Visit
  styles/
```

## Fases
1. Proyecto Vite + repo en GitHub + deploy ("hola mundo" en internet)
2. Interfaz con datos falsos (arrays como maqueta)
3. Conectar Supabase: leer servicios y guardar reservas
4. Lógica de horas disponibles
5. Login y panel del dentista (confirmar/cancelar, realtime)
6. Historial de pacientes (fichas, visitas, notas y pendientes)
7. Anticipo con link de Mercado Pago, README y pulido

## Reglas técnicas
- Nunca pongas llaves secretas en el código del frontend. La URL y la anon key de Supabase van en `.env` (variables `VITE_...`) y `.env` no se sube a GitHub.
- El historial de pacientes es información de salud: con RLS, solo el dentista autenticado puede leerlo o escribirlo; el público solo puede crear reservas. En el demo usamos solo datos inventados.
- Commits pequeños y con mensajes claros.
