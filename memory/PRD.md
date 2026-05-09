# PRD — Sitio Web Dante Leija

## Problema original
Sitio web profesional para Dante Leija (Psicólogo clínico). Página de entrada clara con su nombre y dos rutas:
1. "Soy una persona y busco terapia" (sin mencionar CEO Learning)
2. "Soy empresa y busco apoyo para mi equipo" (CEO Learning)

Contacto: contacto@ceolearning.mx · Consultorio en Monterrey, N.L.

## Personas
- **Persona individual**: ansiedad, estrés, depresión, crisis o agotamiento — busca terapia (online o presencial).
- **Empresa / RRHH / CEO**: sufre tensión humana en la operación, busca capacitación y consultoría.

## Arquitectura
- **Frontend**: React 19 + React Router 7 + Tailwind + shadcn/ui + sonner. Tipografía Outfit + Work Sans. Paleta estricta del usuario.
- **Backend**: FastAPI + MongoDB (Motor). Modelos Pydantic con EmailStr y Literal validation.
- **Storage**: MongoDB collections `contact_requests` y `leads` (UUIDs, ISO datetimes, sin _id en respuestas).

## Implementado (Feb 2026)
- [x] Hero landing dual-CTA con foto real de Dante
- [x] Página /persona: terapia (online/presencial Monterrey), 3 pasos para iniciar, agendar conversación
- [x] Página /empresa: 6 servicios CEO Learning (Capacitación con 5 cursos, Coaching ejecutivo, Coaching de equipos, Psicoterapia en empresa, Institucionalización, NOM-035)
- [x] Sección regalo PDF "Manual para Juntas Efectivas" con descarga automática + botón fallback
- [x] Navbar transparente en home / sólido en internas, mobile menu
- [x] Footer con contacto y ubicación
- [x] Backend: POST/GET /api/contact (audience persona|empresa, modalidad opcional), POST/GET /api/lead (PDF lead capture)
- [x] Validación email + audience con respuestas 422
- [x] Tests backend: 9/9 pasados. Tests frontend e2e: 100% pasados.

## Backlog (P1/P2)
- **P1**: Acceso protegido a `/admin` para que Dante vea contactos y leads desde el navegador (hoy se consultan vía GET API directa).
- **P1**: Envío automático de email de confirmación al usuario y notificación a Dante (Resend/SendGrid).
- **P2**: Página individual por curso de capacitación con descripción extendida.
- **P2**: Sección de testimonios y casos de empresas (con permiso).
- **P2**: Blog / artículos sobre salud mental y liderazgo (SEO).
- **P2**: Analítica (Plausible/Google Analytics) para medir conversión por ruta.

## URLs y assets
- Foto Dante: https://customer-assets.emergentagent.com/job_bienestar-laboral/artifacts/ds76xo0j_ProyectDL_v2.png
- PDF gift: https://customer-assets.emergentagent.com/job_bienestar-laboral/artifacts/subx3h4e_MANUAL%20PARA%20JUNTAS%20EFECTIVAS.pdf
