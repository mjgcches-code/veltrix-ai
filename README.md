# VELTRIX AI

Base full-stack para una plataforma comercial de chat, generación de imágenes/vídeos, cuentas y suscripciones. Diseño inicial basado en la identidad visual facilitada.

## Requisitos
- Node.js 20.
- Proyecto Supabase.
- Clave de un proveedor compatible con API OpenAI para chat.
- Cuenta Fal.ai y modelos habilitados para imagen/vídeo.
- Cuenta Stripe y productos/precios recurrentes.

## Instalación
1. `npm install`
2. Copia `.env.example` a `.env.local` y completa las claves.
3. En Supabase, ejecuta `supabase/schema.sql` en SQL Editor. Configura Auth > URL Configuration y la confirmación de email.
4. Añade `AI_API_KEY`, `AI_BASE_URL`, `AI_DEFAULT_MODEL` y `AI_AVAILABLE_MODELS` (IDs separados por coma y habilitados en tu cuenta).
5. En Fal.ai, configura `FAL_KEY`, `FAL_IMAGE_MODEL` y `FAL_VIDEO_MODEL`. El endpoint de vídeo debe ser un modelo queue compatible; los parámetros pueden variar por modelo y requieren adaptación.
6. En Stripe crea un producto mensual de 10 EUR y, si venderás en USD, otro precio mensual USD. Pega sus IDs en `STRIPE_PRICE_ID_EUR` y `STRIPE_PRICE_ID_USD`. Configura webhook a `/api/stripe/webhook` para `checkout.session.completed`, `customer.subscription.updated` y `customer.subscription.deleted`.
7. `npm run dev` y abre `http://localhost:3000`.

## Variables secretas
Nunca pongas `SUPABASE_SERVICE_ROLE_KEY`, `AI_API_KEY`, `FAL_KEY`, `STRIPE_SECRET_KEY` o `STRIPE_WEBHOOK_SECRET` en variables `NEXT_PUBLIC_*`. Solo URL y anon key de Supabase son públicas.

## Estado de las funciones
- Landing, marca, responsive y pantallas de registro/login: implementadas.
- Chat: endpoint real compatible con OpenAI Chat Completions; requiere proveedor/modelo configurado.
- Generación: cola Fal.ai y contador compartido diario; requiere modelo compatible y configurar el sondeo de `statusUrl`/`responseUrl` para recuperar el resultado.
- Stripe: checkout, portal de cliente y webhook básico. Debe probarse con Stripe CLI antes de producción.
- Persistencia: esquema Supabase con RLS, historial y contador atómico.

## Antes de vender (imprescindible)
Esta base es un starter funcional, no una certificación de producción. Añadir y probar: recuperación de contraseña, edición/borrado de conversaciones, vista de historial de generaciones y descarga de resultados, sondeo de trabajos asíncronos, moderación de prompts/salidas, límites por coste y rate limiting por IP/cuenta, verificación de email/anti-bot, registro de eventos Stripe idempotente, gestión de reembolsos/impuestos, monitorización, backups, términos, privacidad, cookies y cumplimiento RGPD. Revisar también el RPC de cuotas y su contexto de ejecución en el proyecto Supabase real.

## Precios por región
El checkout recibe moneda seleccionada por el cliente y usa Price IDs configurados en Stripe. Para producción, resolver país/moneda en servidor con una regla fiscal/comercial explícita; no confiar en la moneda enviada por el navegador. Los precios e impuestos deben mostrarse según los Price IDs realmente disponibles.

## Administración
`ADMIN_USER_IDS` reserva UUIDs de usuarios administradores, pero la interfaz/API de administración aún debe implementarse antes de habilitar acceso de propietarios. No se debe conceder rol admin por metadata editable desde el cliente.
