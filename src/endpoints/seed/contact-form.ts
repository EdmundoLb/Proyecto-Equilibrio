import { RequiredDataFromCollectionSlug } from 'payload'

import { heading, paragraph, richText } from './richtext'

export const contactForm: RequiredDataFromCollectionSlug<'forms'> = {
  title: 'Formulario de contacto',
  submitButtonLabel: 'Enviar consulta',
  confirmationType: 'message',
  confirmationMessage: richText(
    heading('h2', 'Gracias por escribirnos. Ya dio el primer paso.'),
    paragraph(
      'Una persona de nuestro equipo le va a contactar hoy mismo, por llamada o WhatsApp, al número que nos dejó. Le escribiremos desde el +506 7168 5868: guárdelo para reconocernos.',
    ),
    paragraph('Lo que nos contó es confidencial y solo lo lee el equipo clínico.'),
    paragraph('Si está en peligro o la situación empeora mientras tanto, llame al 911.'),
  ),
  // El aviso a la clínica lo manda notifyNewSubmission (src/plugins/formSubmissions.ts) a LEADS_TO,
  // así no depende de esta configuración ni de volver a correr el seed.
  emails: [],
  fields: [
    {
      name: 'nombre',
      blockName: 'nombre',
      blockType: 'text',
      label: 'Nombre',
      required: true,
      width: 50,
    },
    {
      name: 'telefono',
      blockName: 'telefono',
      blockType: 'text',
      label: 'Teléfono o WhatsApp',
      required: true,
      width: 50,
    },
    {
      name: 'email',
      blockName: 'email',
      blockType: 'email',
      label: 'Correo electrónico',
      required: false,
      width: 100,
    },
    {
      name: 'para-quien',
      blockName: 'para-quien',
      blockType: 'select',
      label: '¿Para quién es la consulta?',
      required: true,
      width: 100,
      options: [
        { label: 'Para mí', value: 'para-mi' },
        { label: 'Para un familiar o ser querido', value: 'familiar' },
        { label: 'Para una empresa o institución', value: 'institucion' },
      ],
    },
    {
      name: 'asunto',
      blockName: 'asunto',
      blockType: 'select',
      label: '¿Sobre qué es su consulta?',
      required: false,
      width: 100,
      options: [
        { label: 'Quiero información sobre el programa', value: 'informacion' },
        { label: 'Quiero agendar una primera evaluación', value: 'evaluacion' },
        { label: 'Ya participo en el programa', value: 'paciente' },
        { label: 'Cursos del Instituto Equilibrio', value: 'instituto' },
        { label: 'Otro tema', value: 'otro' },
      ],
    },
    {
      name: 'mensaje',
      blockName: 'mensaje',
      blockType: 'textarea',
      label: 'Mensaje',
      required: false,
      width: 100,
    },
    {
      name: 'consentimiento',
      blockName: 'consentimiento',
      blockType: 'checkbox',
      label: 'Acepto que Proyecto Equilibrio utilice estos datos únicamente para responder mi consulta.',
      required: true,
      width: 100,
    },
  ],
}
