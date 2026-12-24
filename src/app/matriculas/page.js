import Link from 'next/link'
import { getCourses } from '../services/courses'
import styles from './style.module.scss'

export const metadata = {
  title: 'Formas de ingresso 2027.1 | UNIFAZAG',
  description:
    'Escolha a forma de ingresso ou retome sua inscrição no portal do candidato.',
  alternates: { canonical: '/matriculas' },
}

const portal =
  'https://portais.qualinfonet.com.br/fazag/portalcandidato.vestibular.php'
const options = [
  [
    '20271A',
    'Vestibular agendado',
    'Quero escolher uma data e um horário para a prova.',
  ],
  ['20271E', 'Nota do ENEM', 'Quero usar meu resultado do ENEM.'],
  [
    '20271T',
    'Transferência externa',
    'Já estudo em outra instituição e quero me transferir.',
  ],
  ['20271S', 'Segunda graduação', 'Já tenho diploma de graduação.'],
]

export default async function Matriculas({ searchParams }) {
  const { curso } = await searchParams
  const course =
    curso && (await getCourses()).find((item) => item.uid === curso)
  return (
    <main
      className={styles.container}
      data-course={course?.uid}
      data-turn={course?.turn}
    >
      <h1>Inscrições UNIFAZAG 2027.1</h1>
      <div className={styles.containerLinks} id="ingresso">
        {course && (
          <p className={styles.choice}>
            <strong>
              {[course.title, course.turn].filter(Boolean).join(' • ')}
            </strong>
            <Link href="/#nossos-cursos">Trocar curso</Link>
          </p>
        )}
        <h2>Como você quer entrar na UNIFAZAG?</h2>
        <p>
          O portal do candidato abre em outra aba.{' '}
          {course && 'Selecione o curso e o turno no portal. '}Confira o período
          e os documentos exigidos antes de concluir.
        </p>
        <div className={styles.linkContainer}>
          {options.map(([code, title, summary]) => (
            <a
              key={code}
              className={styles.link}
              target="_blank"
              rel="noopener noreferrer"
              data-admission={code}
              href={portal + '?acao=directclean&vest_codigo=' + code}
            >
              {title} ↗<small>{summary}</small>
            </a>
          ))}
        </div>
        <div className={styles.linkContinueContainer}>
          <strong>Já começou a inscrição?</strong>
          <a
            className={styles.linkAcess}
            target="_blank"
            rel="noopener noreferrer"
            data-admission="resume"
            href={portal}
          >
            Retome no portal do candidato ↗
          </a>
          <a
            href={
              'https://api.whatsapp.com/send?phone=5575981048077&text=' +
              encodeURIComponent(
                'Olá! Poderia enviar o edital e a lista de documentos para ' +
                  (course?.title || 'a graduação') +
                  ' em 2027.1?',
              )
            }
            target="_blank"
            rel="noopener noreferrer"
          >
            Tirar dúvidas pelo WhatsApp
          </a>
        </div>
      </div>
    </main>
  )
}
