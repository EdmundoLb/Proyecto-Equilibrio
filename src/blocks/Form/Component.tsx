'use client'
import type { FormFieldBlock, Form as FormType } from '@payloadcms/plugin-form-builder/types'

import { CircleAlert, LoaderCircle, Lock } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import RichText from '@/components/RichText'
import { Button } from '@/components/ui/button'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

import { fields } from './fields'
import { getClientSideURL } from '@/utilities/getURL'
import { ELAPSED_FIELD, HONEYPOT_FIELD } from '@/utilities/formSpam'

export type FormBlockType = {
  blockName?: string
  blockType?: 'formBlock'
  enableIntro: boolean
  form: FormType
  introContent?: DefaultTypedEditorState
}

export const FormBlock: React.FC<
  {
    /** Sin contenedor propio: lo usa FormSection, que ya da el ancho y el fondo */
    bare?: boolean
    id?: string
  } & FormBlockType
> = (props) => {
  const {
    bare,
    enableIntro,
    form: formFromProps,
    form: { id: formID, confirmationMessage, confirmationType, redirect, submitButtonLabel } = {},
    introContent,
  } = props

  const formMethods = useForm({
    defaultValues: formFromProps.fields,
  })
  const {
    control,
    formState: { errors },
    handleSubmit,
    register,
  } = formMethods

  const [isLoading, setIsLoading] = useState(false)
  const [hasSubmitted, setHasSubmitted] = useState<boolean>()
  const [error, setError] = useState<{ message: string; status?: string } | undefined>()
  const router = useRouter()
  const statusRef = useRef<HTMLDivElement>(null)
  // Anti-spam sin fricción: un campo trampa invisible y el tiempo que tardó en completarse.
  // La hora de inicio se guarda en el propio formulario al montarse; se lee al enviar.
  const formRef = useRef<HTMLFormElement>(null)
  useEffect(() => {
    if (formRef.current) formRef.current.dataset.startedAt = String(Date.now())
  }, [])

  // Al enviar o fallar, el foco va al mensaje para que los lectores de pantalla lo anuncien
  // y nadie quede frente a un formulario que desapareció sin explicación.
  useEffect(() => {
    if (hasSubmitted || error) statusRef.current?.focus()
  }, [hasSubmitted, error])

  const onSubmit = useCallback(
    (data: FormFieldBlock[], event?: React.BaseSyntheticEvent) => {
      const formEl = event?.target instanceof HTMLFormElement ? event.target : null
      const honeypot = (formEl?.elements.namedItem('website') as HTMLInputElement | null)?.value ?? ''
      const startedAt = Number(formEl?.dataset.startedAt) || Date.now()

      const submitForm = async () => {
        setError(undefined)
        setIsLoading(true)

        const dataToSend = [
          ...Object.entries(data).map(([name, value]) => ({ field: name, value })),
          { field: HONEYPOT_FIELD, value: honeypot },
          { field: ELAPSED_FIELD, value: String(Date.now() - startedAt) },
        ]

        try {
          const req = await fetch(`${getClientSideURL()}/api/form-submissions`, {
            body: JSON.stringify({
              form: formID,
              submissionData: dataToSend,
            }),
            headers: {
              'Content-Type': 'application/json',
            },
            method: 'POST',
          })

          if (req.status >= 400) {
            console.warn(await req.json().catch(() => undefined))
            setIsLoading(false)
            setError({ message: 'No pudimos enviar su consulta.', status: String(req.status) })
            return
          }

          setIsLoading(false)
          setHasSubmitted(true)

          if (confirmationType === 'redirect' && redirect) {
            const { url } = redirect

            const redirectUrl = url

            if (redirectUrl) router.push(redirectUrl)
          }
        } catch (err) {
          console.warn(err)
          setIsLoading(false)
          setError({ message: 'No pudimos enviar su consulta. Revise su conexión a internet.' })
        }
      }

      void submitForm()
    },
    [router, formID, redirect, confirmationType],
  )

  return (
    <div className={bare ? undefined : 'container lg:max-w-[48rem]'}>
      {enableIntro && introContent && !hasSubmitted && (
        <RichText className="mb-8 lg:mb-12" data={introContent} enableGutter={false} />
      )}
      <div className="surface p-6 md:p-10">
        <FormProvider {...formMethods}>
          {hasSubmitted && confirmationType === 'message' && (
            <div className="animate-rise focus:outline-none" ref={statusRef} role="status" tabIndex={-1}>
              <RichText data={confirmationMessage} enableGutter={false} />
            </div>
          )}
          {error && (
            <div
              className="mb-8 flex animate-rise gap-3 rounded-2xl bg-error p-4 text-foreground focus:outline-none"
              ref={statusRef}
              role="alert"
              tabIndex={-1}
            >
              <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-destructive" />
              <p>
                <strong>{error.message}</strong> Intente de nuevo en unos minutos o escríbanos por
                WhatsApp: le respondemos igual de rápido.
              </p>
            </div>
          )}
          {!hasSubmitted && (
            <form id={formID} noValidate onSubmit={handleSubmit(onSubmit)} ref={formRef}>
              {/* Trampa para bots: fuera de la pantalla, del teclado y de los lectores de pantalla */}
              <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
                <label htmlFor={`${formID}-website`}>No completar</label>
                <input autoComplete="off" id={`${formID}-website`} name="website" tabIndex={-1} type="text" />
              </div>
              <div className="mb-8 flex flex-wrap gap-6">
                {formFromProps &&
                  formFromProps.fields &&
                  formFromProps.fields?.map((field, index) => {
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    const Field: React.FC<any> = fields?.[field.blockType as keyof typeof fields]
                    if (Field) {
                      return (
                        <Field
                          form={formFromProps}
                          key={index}
                          {...field}
                          {...formMethods}
                          control={control}
                          errors={errors}
                          register={register}
                        />
                      )
                    }
                    return null
                  })}
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <Button className="max-sm:w-full" disabled={isLoading} form={formID} size="lg" type="submit" variant="accent">
                  {isLoading && <LoaderCircle aria-hidden className="size-5 animate-spin" />}
                  {isLoading ? 'Enviando…' : submitButtonLabel || 'Enviar'}
                </Button>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Lock aria-hidden className="size-4 shrink-0" />
                  <span>
                    Toda consulta es confidencial.{' '}
                    <Link className="font-semibold text-primary underline underline-offset-4" href="/privacidad">
                      Política de privacidad
                    </Link>
                  </span>
                </p>
              </div>
              <p aria-live="polite" className="sr-only">
                {isLoading ? 'Enviando su consulta…' : ''}
              </p>
            </form>
          )}
        </FormProvider>
      </div>
    </div>
  )
}
