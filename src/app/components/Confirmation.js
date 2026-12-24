import Link from 'next/link'
import styles from './confirmation.module.scss'

export function Confirmation({
  title,
  children,
  courses = [],
  admission = false,
}) {
  const course = courses.length === 1 ? courses[0] : null
  const message =
    'Olá! Preciso de ajuda com ' +
    (admission ? 'a inscrição' : 'o recebimento do e-mail') +
    (course ? ' de ' + course.title : '') +
    ' para 2027.1.'
  return (
    <main
      className={styles.panel}
      data-course={course?.uid}
      data-turn={course?.turn}
    >
      <h1>{title}</h1>
      <p>{children}</p>
      {courses.map(({ uid, title }) => (
        <Link key={uid} href={'/cursos/' + uid}>
          {title} →
        </Link>
      ))}
      {!admission && (
        <Link
          className={styles.action}
          href={course ? '/matriculas?curso=' + course.uid : '/matriculas'}
        >
          Ver formas de ingresso
        </Link>
      )}
      <Link href="/#nossos-cursos">Voltar ao catálogo</Link>
      <a
        target="_blank"
        rel="noopener noreferrer"
        href={
          'https://api.whatsapp.com/send?phone=5575981048077&text=' +
          encodeURIComponent(message)
        }
      >
        Pedir ajuda pelo WhatsApp ↗
      </a>
    </main>
  )
}
