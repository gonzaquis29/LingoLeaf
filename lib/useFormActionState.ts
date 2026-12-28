'use client'

import { useActionState, startTransition, type FormEvent } from 'react'

// React 19 vacía (reset) los campos de un <form action={...}> cuando la Server Action termina,
// aunque haya devuelto un error: se pierde el correo escrito tras una contraseña incorrecta, el
// texto pegado que era muy corto, o el idioma elegido en el onboarding. Con onSubmit se envía el
// mismo FormData pero el formulario conserva lo que escribió la persona.
export function useFormActionState<State>(
  action: (prev: State | undefined, formData: FormData) => Promise<State | undefined>
) {
  const [state, dispatch, pending] = useActionState(action, undefined)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    startTransition(() => dispatch(formData))
  }

  return [state, onSubmit, pending] as const
}
