import Image from 'next/image'
import Link from 'next/link'
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi'
import { getCourses } from './services/courses'
import { Courses } from './components/Courses'
import { FiveReasons } from './components/FiveReasons'
import { Slide } from './components/Slide'
import student from '../../public/hero/estudante.webp'
import { Footer } from './components/Footer'
import styles from './page.module.scss'

export const metadata = { alternates: { canonical: '/' } }

export default async function Home() {
  const courses = await getCourses()
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.frame}>
          <Image
            src={student}
            priority
            sizes="(max-width: 720px) 91vw, 720px"
            alt=""
            className={styles.student}
          />
          <svg className={styles.rays} viewBox="0 0 100 96" aria-hidden="true">
            <path d="M69 48L50 5M48 60L8 32M45 81L4 83" />
          </svg>
          <div className={styles.copy}>
            <div className={styles.label}>
              Processo seletivo <span>/</span> 2027.1
            </div>
            <h1>
              <strong>
                <em>Graduação</em>
                <svg viewBox="0 0 500 25" aria-hidden="true">
                  <path d="M3 17Q220 -11 494 10Q502 13 496 19Q239 4 5 25Q0 24 3 17" />
                </svg>
              </strong>
              <b>presencial</b>
              <br />
              em <b>Valença, BA</b>
            </h1>
            <div className={styles.actions}>
              <Link href="#nossos-cursos">
                Ver {courses.length} cursos <FiArrowDown />
              </Link>
              <Link href="/matriculas">
                Inscreva-se <FiArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Courses courses={courses} />
      <section id="formas-de-ingresso" className={styles.admission}>
        <h2>Formas de ingresso</h2>
        <p>
          Agende o vestibular, use sua nota do ENEM, peça transferência ou
          comece uma segunda graduação.
        </p>
        <Link href="/matriculas">
          Iniciar ou retomar a inscrição <FiArrowUpRight />
        </Link>
      </section>
      <Slide />
      <FiveReasons />
      <Footer />
    </main>
  )
}
