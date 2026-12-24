import Image from 'next/image'
import Link from 'next/link'
import { FiArrowDown, FiArrowUpRight, FiAward, FiUsers } from 'react-icons/fi'
import { PiGraduationCap } from 'react-icons/pi'
import { Courses } from './components/Courses'
import { FiveReasons } from './components/FiveReasons'
import { Slide } from './components/Slide'
import student from '../../public/hero/estudante.webp'
import { Footer } from './components/Footer'
import styles from './page.module.scss'

const socialProof = [
  {
    quote:
      'A estrutura prática dos laboratórios e os professores me deram a certeza de que escolhi a faculdade certa para o meu futuro.',
    author: 'Mariana Silva',
    info: 'Graduanda de Odontologia',
  },
  {
    quote:
      'Concluí minha formação na FAZAG e hoje vejo como os diferenciais práticos me prepararam para o mercado de trabalho. Recomendo de olhos fechados!',
    author: 'Carlos Andrade',
    info: 'Egresso de Enfermagem',
  },
  {
    quote:
      'Com suporte contínuo dos docentes e incentivo à pesquisa e estágio, conquistei minha primeira vaga profissional antes mesmo de me formar.',
    author: 'Juliana Costa',
    info: 'Graduanda em Fisioterapia',
  },
]

export default function Home() {
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.frame}>
          <Image
            src={student}
            priority
            unoptimized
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
                <em>seu</em> futuro
                <svg viewBox="0 0 500 25" aria-hidden="true">
                  <path d="M3 17Q220 -11 494 10Q502 13 496 19Q239 4 5 25Q0 24 3 17" />
                </svg>
              </strong>
              <b>começa</b> com
              <br />
              uma <b>escolha</b>
            </h1>
            <div className={styles.actions}>
              <Link href="#nossos-cursos">
                Conheça os cursos <FiArrowDown />
              </Link>
              <Link href="/matriculas">
                Inscreva-se <FiArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <div className={styles.stats}>
        <div>
          <PiGraduationCap />
          <strong>16</strong>{' '}
          <span>
            cursos de
            <br />
            graduação
          </span>
        </div>
        <div>
          <FiAward />
          <strong>24</strong>{' '}
          <span>
            anos de
            <br />
            história
          </span>
        </div>
        <div>
          <FiUsers />
          <strong>+5.000</strong>{' '}
          <span>
            alunos
            <br />
            formados
          </span>
        </div>
      </div>
      <Courses />
      <Slide />
      <FiveReasons />
      <section className={styles.stories}>
        <h2>
          Quem estudou <em>aqui</em>
        </h2>
        <div>
          {socialProof.map(({ author, quote, info }) => (
            <figure key={author}>
              <blockquote>“{quote}”</blockquote>
              <figcaption>
                <strong>{author}</strong>
                {info}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  )
}
