'use client'
import { useRef, useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { Phone } from '../components/Phone'
import { QuillEditor } from '../components/QuillEditor'
import { hasEssay, validContact } from '../services/validation'
import { track } from '../services/analytics'
import styles from './style.module.scss'

export default function Form({ courses }) {
  const [ingresso, setIngresso] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const started = useRef(false)
  const saved = useRef(null)
  const router = useRouter()
  const essay = ingresso === 'Vestibular Online'
  async function handleSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    if (!validContact(data) || !data.city.trim())
      return setError('Confira seus dados de contato e cidade.')
    if (essay && !hasEssay(code))
      return setError('Escreva a redação antes de enviar.')
    setLoading(true)
    setError('')
    const key = JSON.stringify(data)
    try {
      if (saved.current !== key) {
        await axios.post('/api/inscricao/create', data)
        saved.current = key
        track('generate_lead', { form: 'inscricao' })
      }
      await axios.post('/api/inscricao/email', {
        ...data,
        text: essay ? code : '',
      })
      router.push('/inscricao-enviada?ingresso=' + encodeURIComponent(ingresso))
    } catch {
      track('form_error', { form: 'inscricao' })
      setError(
        'Não foi possível confirmar o envio. Revise os dados e tente novamente.',
      )
      setLoading(false)
    }
  }
  return (
    <main className={styles.container}>
      <h1>Inscrições UNIFAZAG 2027.1</h1>
      <form
        className={styles.formContainer}
        onSubmit={handleSubmit}
        onInvalid={(event) =>
          track('form_error', { form: 'inscricao', field: event.target.name })
        }
        onChange={() => {
          if (!started.current) track('form_start', { form: 'inscricao' })
          started.current = true
        }}
      >
        <div className={styles.inputContainer}>
          <label htmlFor="psName">Nome completo</label>
          <input
            autoComplete="name"
            className={styles.input}
            type="text"
            name="nome"
            id="psName"
            required
          />
          <label htmlFor="tel">Celular com DDD</label>
          <Phone className={styles.input} />
          <label htmlFor="psEmail">E-mail</label>
          <input
            autoComplete="email"
            className={styles.input}
            name="email"
            type="email"
            id="psEmail"
            required
          />
          <label htmlFor="psCity">Cidade</label>
          <input
            className={styles.input}
            name="city"
            type="text"
            id="psCity"
            required
          />
          <div className={styles.containerSelect}>
            <div className={styles.divSelect}>
              <select
                aria-label="Como conheceu a UNIFAZAG?"
                name="conheceu"
                defaultValue=""
                id="psSelectOne"
                className={styles.select}
              >
                <option className={styles.optionOne} value="" disabled>
                  Como conheceu a UNIFAZAG?
                </option>
                <option value="Facebook">Facebook</option>
                <option value="Instagram">Instagram</option>
                <option value="Google">Google</option>
                <option value="Whatsapp">Whatsapp</option>
                <option value="Panfleto">Panfleto</option>
                <option value="Site">Site</option>
                <option value="Amigo">Amigo</option>
                <option value="Outros">Outros</option>
              </select>
            </div>
            <div className={styles.divSelect}>
              <select
                required
                aria-label="Forma de ingresso"
                name="ingresso"
                defaultValue=""
                id="psSelectTwo"
                className={styles.select}
                onChange={(e) => {
                  setIngresso(e.target.value)
                }}
              >
                <option value="" className={styles.optionOne} disabled>
                  Como deseja ingressar?
                </option>
                <option value="Vestibular Online">Vestibular Online</option>
                <option value="Nota do ENEM">Nota do ENEM</option>
                <option value="Transferência Externa">
                  Transferência Externa
                </option>
                <option value="Segunda Graduação">Segunda Graduação</option>
              </select>
            </div>
          </div>
          <section>
            <div className={styles.divCourseSelect}>
              <select
                required
                name="course"
                aria-label="Curso"
                id="psCourse"
                className={styles.selectCourse}
                defaultValue=""
              >
                <option value="" disabled>
                  Selecione o curso
                </option>
                {courses.map((title) => (
                  <option key={title}>{title}</option>
                ))}
              </select>
            </div>
          </section>

          <div className={styles.divCourseSelect}>
            <select
              aria-label="Parceiro de bolsa (opcional)"
              name="bolsa"
              id="psBolsa"
              className={styles.selectCourse}
              defaultValue=""
            >
              <option className={styles.optionOne} value="" disabled>
                Parceiro de bolsa (opcional)
              </option>
              <option value="Motiva Bolsas">Motiva Bolsas</option>
              <option value="Educa Mais Brasil">Educa Mais Brasil</option>
              <option value="Quero Bolsa">Quero Bolsa</option>
              <option value="Bolsa TRANSformar">Bolsa TRANSformar</option>
              <option value="Outro">Outro</option>
            </select>
          </div>

          <div>
            {ingresso === 'Vestibular Online' && (
              <>
                <section className={styles.instrucoesDiv}>
                  <hr />
                  <h2>Instruções</h2>
                  <span>Leia com atenção o tema proposto</span>
                  <span>Será ANULADA a Redação que:</span>
                  <span>1. Redigida fora dos temas propostos;</span>
                  <span>2. Apresentada em forma de verso;</span>
                </section>
                <hr />
                <section className={styles.divRedacao}>
                  <h2>Redação</h2>
                  <h3>Tema: Exclusão Social</h3>
                  <p>
                    A Exclusão Social designa um processo de afastamento e
                    privação de determinados indivíduos ou de grupos sociais em
                    diversos âmbitos da estrutura da sociedade.
                  </p>
                  <p>
                    Trata-se de uma condição inerente ao capitalismo
                    contemporâneo, ou seja, esse problema social foi
                    impulsionado pela estrutura desse sistema econômico e
                    político.
                  </p>
                  <p>
                    Com base nos conhecimentos construídos ao longo de sua
                    formação, redija texto dissertativo- argumentativo em
                    modalidade escrita formal da língua portuguesa sobre o tema
                    “Exclusão Social”, apresentando proposta de intervenção que
                    respeite os direitos humanos. Selecione, organize e
                    relacione, de forma coerente e coesa, argumentos e fatos
                    para defesa de seu ponto de vista.
                  </p>
                </section>

                <div className={styles.textDiv}>
                  <QuillEditor onChange={setCode} value={code} />
                </div>
              </>
            )}
            <p>
              Usamos seus dados para processar a inscrição e entrar em contato
              sobre o processo seletivo.
            </p>
            {error && <p role="alert">{error}</p>}
            <button
              className={styles.buttonSubmit}
              type="submit"
              disabled={loading}
            >
              {loading ? 'Enviando…' : 'Enviar'}
            </button>
          </div>
        </div>
      </form>
    </main>
  )
}
