import type { CollectionAfterChangeHook, CollectionBeforeValidateHook } from 'payload'
import { APIError } from 'payload'

import type { Form } from '@/payload-types'
import { ELAPSED_FIELD, HONEYPOT_FIELD } from '@/utilities/formSpam'
import { getServerSideURL } from '@/utilities/getURL'

/** Un humano tarda más que esto en completar el formulario; un bot lo envía al instante. */
const MIN_ELAPSED_MS = 2500
const MAX_VALUE_LENGTH = 5000
const MAX_ENTRIES = 40
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Entry = { field?: string; value?: unknown }
type FormField = NonNullable<Form['fields']>[number]

const fieldName = (field: FormField) => ('name' in field ? field.name : undefined)
const isEmpty = (value: unknown) =>
  value === undefined || value === null || value === false || String(value).trim() === ''

const reject = (message: string): never => {
  throw new APIError(message, 400, undefined, true)
}

/**
 * La ruta /api/form-submissions es pública: sin este filtro cualquiera puede llenar la base con
 * spam o con campos inventados. Se valida contra la definición del formulario, del lado del servidor.
 */
export const validateSubmission: CollectionBeforeValidateHook = async ({ data, operation, req }) => {
  if (operation !== 'create' || !data) return data

  const entries: Entry[] = Array.isArray(data.submissionData) ? data.submissionData : []
  if (entries.length === 0 || entries.length > MAX_ENTRIES) reject('Envío no válido.')

  const control = (name: string) => entries.find((entry) => entry?.field === name)?.value
  if (!isEmpty(control(HONEYPOT_FIELD))) reject('Envío no válido.')
  const elapsed = Number(control(ELAPSED_FIELD))
  if (!Number.isFinite(elapsed) || elapsed < MIN_ELAPSED_MS) reject('Envío no válido.')

  const formID = typeof data.form === 'object' && data.form ? data.form.id : data.form
  if (!formID) reject('Falta el formulario.')
  const form = await req.payload
    .findByID({ id: formID, collection: 'forms', depth: 0, req })
    .catch(() => null)
  if (!form) return reject('El formulario no existe.')

  const fields = (form.fields || []).filter((field) => fieldName(field))
  const allowed = new Set(fields.map(fieldName))
  const values = entries.filter(
    (entry) => entry?.field !== HONEYPOT_FIELD && entry?.field !== ELAPSED_FIELD,
  )

  for (const entry of values) {
    if (!entry?.field || !allowed.has(entry.field)) reject('El envío trae campos que no existen.')
    if (typeof entry.value === 'string' && entry.value.length > MAX_VALUE_LENGTH) {
      reject('Uno de los textos es demasiado largo.')
    }
  }

  for (const field of fields) {
    const value = values.find((entry) => entry.field === fieldName(field))?.value
    if ('required' in field && field.required && isEmpty(value)) {
      reject(`Falta completar: ${('label' in field && field.label) || fieldName(field)}.`)
    }
    if (field.blockType === 'email' && !isEmpty(value) && !EMAIL_RE.test(String(value))) {
      reject('El correo electrónico no es válido.')
    }
    if (field.blockType === 'select' && !isEmpty(value)) {
      const options = field.options?.map((option) => option.value) || []
      if (!options.includes(String(value))) reject('Una de las opciones elegidas no es válida.')
    }
  }

  return { ...data, submissionData: values }
}

const escapeHTML = (value: unknown) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!,
  )

/** Campos que no viajan por correo: el texto libre puede traer datos de salud. Se leen en el panel. */
const PRIVATE_FIELDS = new Set(['mensaje', 'message'])

/**
 * Avisa por correo a la clínica de cada consulta nueva (LEADS_TO, separados por coma).
 * Es independiente de la configuración de correos del formulario, así funciona también con la base
 * ya cargada en producción. El correo lleva lo justo para devolver la llamada; el resto queda en el panel.
 */
export const notifyNewSubmission: CollectionAfterChangeHook = async ({ doc, operation, req }) => {
  if (operation !== 'create') return doc
  const to = process.env.LEADS_TO?.split(',').map((address) => address.trim()).filter(Boolean)
  if (!to?.length) {
    req.payload.logger.warn('LEADS_TO no está configurado: la consulta se guardó pero nadie recibe aviso.')
    return doc
  }

  try {
    const formID = typeof doc.form === 'object' ? doc.form.id : doc.form
    const form = await req.payload.findByID({ id: formID, collection: 'forms', depth: 0, req })
    const fields = form.fields || []
    const entries: Entry[] = doc.submissionData || []

    const rows = fields
      .filter((field) => fieldName(field) && field.blockType !== 'checkbox')
      .map((field) => {
        const name = fieldName(field)!
        const label = ('label' in field && field.label) || name
        let value = entries.find((entry) => entry.field === name)?.value
        if (PRIVATE_FIELDS.has(name)) {
          value = isEmpty(value) ? '—' : '(escribió un mensaje: léalo en el panel)'
        } else if (field.blockType === 'select') {
          value = field.options?.find((option) => option.value === value)?.label ?? value
        }
        return { label, name, value: isEmpty(value) ? '—' : value }
      })

    const get = (name: string) => rows.find((row) => row.name === name)?.value
    const nombre = get('nombre') ?? 'sin nombre'
    const asunto = get('asunto')
    const panelURL = `${getServerSideURL()}/admin/collections/form-submissions/${doc.id}`

    const html = `
      <div style="font-family:system-ui,sans-serif;color:#1b2726;max-width:560px">
        <h2 style="color:#164542;margin:0 0 4px">Nueva consulta desde el sitio</h2>
        <p style="margin:0 0 16px;color:#55625f">Formulario: ${escapeHTML(form.title)}</p>
        <table style="border-collapse:collapse;width:100%">
          ${rows
            .map(
              (row) => `<tr>
                <td style="padding:8px 12px 8px 0;border-bottom:1px solid #e2dacb;color:#55625f;vertical-align:top">${escapeHTML(row.label)}</td>
                <td style="padding:8px 0;border-bottom:1px solid #e2dacb;font-weight:600">${escapeHTML(row.value)}</td>
              </tr>`,
            )
            .join('')}
        </table>
        <p style="margin:24px 0">
          <a href="${escapeHTML(panelURL)}" style="background:#f2a23a;color:#1b2726;padding:12px 20px;border-radius:999px;font-weight:700;text-decoration:none">Ver la consulta completa</a>
        </p>
        <p style="font-size:13px;color:#55625f">Información confidencial. No reenvíe este correo.</p>
      </div>`

    await req.payload.sendEmail({
      html,
      subject: `Nueva consulta: ${nombre}${asunto ? ` · ${asunto}` : ''}`,
      to,
    })
  } catch (err) {
    req.payload.logger.error({ err, msg: `No se pudo enviar el aviso de la consulta ${doc.id}.` })
  }

  return doc
}
