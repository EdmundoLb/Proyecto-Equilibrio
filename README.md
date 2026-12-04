# Proyecto Equilibrio — sitio web

## Arranque local

1. Abrir **Docker Desktop** y levantar Postgres: `docker compose up -d`
   (si la base no está corriendo, `npm run dev` falla con `unhandledRejection: undefined` en el Footer).
2. Solo la primera vez (o para restaurar el contenido inicial): `npm run seed`.
   Borra y vuelve a crear páginas, servicios, equipo, sedes y menús. No toca usuarios ni cursos.
3. `npm run dev` → http://localhost:3000 · panel: http://localhost:3000/admin

Los cursos del Instituto Equilibrio se cargan en **/admin → Contenido → Cursos**.

---

Stack: Next.js 16 + Payload CMS 3 (panel y API en la misma app), Postgres, Vercel Blob para imágenes, Tailwind 4.

## Variables de entorno

Copiar `.env.example` a `.env`. En Vercel se cargan las mismas en *Settings → Environment Variables*.

| Variable | Para qué |
| --- | --- |
| `DATABASE_URL` | Postgres. En producción: Supabase, "Transaction pooler" (puerto 6543) |
| `PAYLOAD_SECRET` | Firma las sesiones del panel |
| `NEXT_PUBLIC_SERVER_URL` | URL pública del sitio, sin `/` final |
| `BLOB_READ_WRITE_TOKEN` | Imágenes en Vercel Blob. Vacío en local = `public/media` |
| `RESEND_API_KEY`, `EMAIL_FROM` | Envío de correos. `EMAIL_FROM` tiene que ser de un dominio verificado en Resend |
| `LEADS_TO` | Quién recibe el aviso de cada consulta del formulario (varios: separados por coma) |
| `CRON_SECRET`, `PREVIEW_SECRET` | Tareas programadas y vista previa de borradores |

**Sin `RESEND_API_KEY` y `LEADS_TO`, las consultas se guardan pero nadie recibe aviso.** En local el correo se escribe en la consola.

## Consultas del formulario

- Se ven en **/admin → Consultas**. Solo el rol **Administración** las puede leer o borrar: traen datos de salud (Ley 8968). Los usuarios nuevos se crean con rol **Edición**; el primer usuario del sistema siempre es Administración.
- Cada consulta nueva manda un correo a `LEADS_TO` con nombre, teléfono y motivo. El texto libre del mensaje no viaja por correo: se lee en el panel.
- Anti-spam (`src/plugins/formSubmissions.ts`): campo trampa invisible, tiempo mínimo de llenado y validación del lado del servidor contra la definición del formulario.
- La persona que "lee los mensajes" y el tiempo de respuesta que se muestran junto al formulario se editan en **Configuración del sitio → Contacto**.

## Deploy (Vercel)

`vercel.json` corre `npm run ci`: aplica las migraciones (`payload migrate`) y después compila. Después de cambiar colecciones o campos:

```bash
npm run payload -- migrate:create nombre_del_cambio   # con la base local levantada
npm run generate:types
```

## Pruebas

```bash
npm run test:e2e    # Playwright; levanta `npm run dev` si no está corriendo
npm run test:int    # Vitest
```

Primera vez en una máquina nueva: `npx playwright install chromium`.
