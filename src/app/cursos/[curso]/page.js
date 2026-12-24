import { Footer } from '../../components/Footer'
import Link from 'next/link'
import styles from './style.module.scss'

import { InfoCourse } from '../../components/InfoCourse'
import { getCourses } from '../../services/courses'
import { notFound } from 'next/navigation'
import { PrismicNextImage } from '@prismicio/next'
import { Vagas } from '../../components/Vagas/Vagas'

async function findCourse(params) {
  const { curso } = await params
  const course = (await getCourses()).find((item) => item.uid === curso)
  if (!course) notFound()
  return course
}

export async function generateMetadata({ params }) {
  const course = await findCourse(params)
  const title = course.title + ' em Valença, BA | UNIFAZAG'
  const description = [
    'Graduação em ' + course.title,
    course.modalidade,
    course.turn,
    course.duration,
    'UNIFAZAG 2027.1',
  ]
    .filter(Boolean)
    .join(' • ')
  const url = '/cursos/' + course.uid
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      locale: 'pt_BR',
      images: course.image?.url ? [course.image.url] : [],
    },
  }
}

export default async function Cursos({ params }) {
  const course = await findCourse(params)
  const paragraphs =
    course.description?.filter((block) => block.text?.trim()) || []
  return (
    <main data-course={course.uid} data-turn={course.turn}>
      <div className={styles.imgContainer}>
        <PrismicNextImage
          field={course.image}
          sizes="100vw"
          priority
          className={styles.imgCourses}
          alt=""
        />
        <div className={styles.courseTextContainer}>
          <div className={styles.textContainer}>
            <h1>
              <span>Graduação em Valença, BA</span>
              {course.title}
            </h1>
          </div>
          <div className={styles.boxContainer}>
            <div className={styles.textBoxDiv}>
              {course.grau && (
                <span className={styles.grau}>{course.grau}</span>
              )}

              <h2 className={styles.courseName}>
                {course.title.includes('(')
                  ? course.title.split('(')[0]
                  : course.title}
              </h2>
            </div>

            <div className={styles.ulDiv}>
              <ul>
                {course.duration && (
                  <li>
                    <strong>Duração</strong> {course.duration}
                  </li>
                )}
                {course.modalidade && (
                  <li>
                    <strong>Modalidade</strong> {course.modalidade}
                  </li>
                )}
                {course.turn && (
                  <li>
                    <strong>Turno</strong> {course.turn}
                  </li>
                )}
              </ul>
            </div>

            <Vagas course={course} />
          </div>
        </div>
      </div>
      {paragraphs.length > 0 && (
        <section className={styles.about}>
          <h2>Sobre o curso</h2>
          {paragraphs.map(({ text }, index) => (
            <p key={index}>{text}</p>
          ))}
        </section>
      )}
      <InfoCourse
        course={course.title}
        courseId={course.uid}
        discipline1={course.discipline1}
        discipline2={course.discipline2}
        discipline3={course.discipline3}
        discipline4={course.discipline4}
        discipline5={course.discipline5}
        discipline6={course.discipline6}
      />
      <Link className={styles.more} href="/#nossos-cursos">
        Ver todos os cursos →
      </Link>
      <Footer course={course.uid} />
    </main>
  )
}
