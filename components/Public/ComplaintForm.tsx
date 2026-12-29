'use client'

import { fileComplaint } from '@/app/actions/complaint'
import { useFormActionState } from '@/lib/useFormActionState'
import { Field, FormError, TextArea } from '@/components/Shared/Field'

export function ComplaintForm({ today }: { today: string }) {
  const [state, onSubmit, pending] = useFormActionState(fileComplaint)
  if (state && 'code' in state)
    return (
      <section className="lf-panel mt-6" role="status">
        <h2 className="!mt-0">Hoja de reclamación N.º {state.code}</h2>
        <p>Registrada el {state.date}. Guarda esta copia: es tu constancia.</p>
        <dl className="mt-4 flex flex-col gap-2">{state.copy.map(([name, value]) => <div key={name}><dt className="text-sm font-bold">{name}</dt><dd className="whitespace-pre-line break-words">{value}</dd></div>)}</dl>
        <button type="button" className="lf-btn mt-5 print:hidden" onClick={() => window.print()}>Imprimir o guardar en PDF</button>
      </section>
    )
  return (
    <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
      <p className="text-sm">Fecha: {today}</p>
      <fieldset className="grid gap-3 sm:grid-cols-2">
        <legend className="mb-2 text-sm font-bold">¿Qué quieres registrar?</legend>
        {[['reclamo', 'Reclamo', 'No estoy conforme con el servicio que recibí.'], ['queja', 'Queja', 'No estoy conforme con la atención.']].map(([value, name, detail]) => (
          <label key={value} className="lf-option flex items-start gap-3 px-4 py-3 has-checked:border-[var(--accent)]"><input type="radio" name="kind" value={value} required className="mt-1 h-5 w-5" /><span><b className="block">{name}</b><span className="text-sm">{detail}</span></span></label>
        ))}
      </fieldset>
      <Field name="name" label="Nombre y apellidos" required minLength={3} maxLength={150} autoComplete="name" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="document" label="DNI o carné de extranjería" required minLength={5} maxLength={30} />
        <Field name="phone" label="Teléfono (opcional)" type="tel" maxLength={30} autoComplete="tel" />
      </div>
      <Field name="address" label="Domicilio" required minLength={3} maxLength={250} autoComplete="street-address" />
      <Field name="email" label="Correo" type="email" required maxLength={200} autoComplete="email" hint="Aquí recibirás la respuesta." />
      <Field name="minor_guardian" label="Si eres menor de edad: nombre de tu madre, padre o tutor" maxLength={150} />
      <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
        <Field name="item" label="Producto o servicio" required minLength={2} maxLength={300} defaultValue="Servicio LingoLeaf" />
        <Field name="amount" label="Monto (si hubo)" maxLength={40} />
      </div>
      <TextArea name="detail" label="Detalle del reclamo o la queja" required minLength={10} maxLength={3000} rows={5} />
      <TextArea name="request" label="¿Qué pides?" required minLength={3} maxLength={2000} rows={3} />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <FormError>{state && 'error' in state && state.error}</FormError>
      <button type="submit" disabled={pending} className="lf-btn self-start">{pending ? 'Enviando…' : 'Enviar'}</button>
    </form>
  )
}
