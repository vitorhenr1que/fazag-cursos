'use client'

import { Cross2Icon } from '@radix-ui/react-icons'
import * as Dialog from '@radix-ui/react-dialog'
import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import { Phone } from './Phone'
import { validContact } from '../services/validation'
import { track } from '../services/analytics'
import styles from './ModalMatriz/style.module.scss'

export function ContactDialog({
  title,
  action,
  form,
  details,
  create,
  send,
  success,
}) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const saved = useRef(null)
  const started = useRef(false)
  const router = useRouter()
  const context = { form, course: details.courseId || null }

  async function handleSubmit(event) {
    event.preventDefault()
    const data = {
      ...Object.fromEntries(new FormData(event.currentTarget)),
      ...details,
    }
    if (loading) return
    if (!validContact(data)) {
      setError('Confira o nome, o e-mail e o celular.')
      track('form_error', context)
      return
    }
    setLoading(true)
    setError('')
    const key = JSON.stringify(data)
    try {
      if (saved.current !== key) {
        await axios.post(create, data)
        saved.current = key
        track('generate_lead', context)
      }
      await axios.post(send, data)
      router.push(success)
    } catch (err) {
      track('form_error', context)
      if (form === 'quiz') track('quiz_error')
      setError(
        err.response?.status === 409
          ? 'Matriz indisponível no momento. Consulte a equipe pelo WhatsApp.'
          : saved.current === key
            ? 'Seus dados foram registrados. Não foi possível confirmar o envio do e-mail. Tente novamente.'
            : 'Não foi possível registrar o pedido. Tente novamente.',
      )
      setLoading(false)
    }
  }

  return (
    <Dialog.Root
      onOpenChange={(open) => {
        if (!open) started.current = false
        if (open && form === 'matriz') track('open_curriculum', context)
      }}
    >
      <Dialog.Trigger className={styles.btnMatriz}>{action}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.DialogOverlay} />
        <Dialog.Content className={styles.DialogContent}>
          <Dialog.Title className={styles.DialogTitle}>{title}</Dialog.Title>
          <Dialog.Description>
            Informe seu nome e e-mail para receber o material. O celular é para
            contato sobre o seu pedido.
          </Dialog.Description>
          <form
            onSubmit={handleSubmit}
            onInvalid={(e) =>
              track('form_error', { ...context, field: e.target.name })
            }
            onChange={() => {
              if (!started.current) track('form_start', context)
              started.current = true
            }}
          >
            <fieldset disabled={loading}>
              <label htmlFor="name" className={styles.labels}>
                Nome
              </label>
              <input
                type="text"
                name="nome"
                id="name"
                autoComplete="name"
                className={styles.input}
                required
              />
              <label htmlFor="email" className={styles.labels}>
                E-mail
              </label>
              <input
                type="email"
                name="email"
                id="email"
                autoComplete="email"
                className={styles.input}
                required
              />
              <label htmlFor="tel" className={styles.labels}>
                Celular com DDD
              </label>
              <Phone className={styles.input} />
              {error && <p role="alert">{error}</p>}
              <button className={styles.enviarButton} type="submit">
                {loading ? 'Enviando…' : action}
              </button>
            </fieldset>
          </form>
          <Dialog.Close className={styles.close} aria-label="Fechar">
            <Cross2Icon />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
