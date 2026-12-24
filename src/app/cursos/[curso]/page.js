import { Footer } from '../../components/Footer'
import { Courses } from '../../components/Courses'
import styles from './style.module.scss'

import { InfoCourse } from '../../components/InfoCourse'
import { getClient } from '../../services/prismic'
import { PrismicNextImage } from '@prismicio/next'
import { Vagas } from '../../components/Vagas/Vagas'

export async function generateMetadata({ params }) {
  const { curso } = await params
  const client = getClient()
  const response = await client.getByUID('courses', curso, {})
  const course = response.data

  return {
    title: `${course.title} | UNIFAZAG`,
    description: `Graduação em ${course.title}, ${course.modalidade}, em ${course.duration}`,
  }
}

export default async function Cursos({ params }) {
  const { curso } = await params
  const client = getClient()
  const response = await client.getByUID('courses', curso, {})
  const course = response.data

  return (
    <main>
      <div className={styles.imgContainer}>
        <PrismicNextImage
          field={course.image}
          className={styles.imgCourses}
          alt=""
        />
        <div className={styles.courseTextContainer}>
          <div className={styles.textContainer}>
            <h1>
              <span>Graduação em</span>
              {course.title}
            </h1>
            <p>{course.description[0].text}</p>
          </div>
          <div className={styles.boxContainer}>
            <div className={styles.textBoxDiv}>
              <span className={styles.grau}>{course.grau} em</span>

              <h2 className={styles.courseName}>
                {course.title.includes('(')
                  ? course.title.split('(')[0]
                  : course.title}
              </h2>
            </div>

            <div className={styles.ulDiv}>
              <ul>
                <li>
                  <strong>Conclusão prevista em:</strong> {course.duration}
                </li>
                <li>
                  <strong>Modalidade do curso:</strong> {course.modalidade}
                </li>
                <li>
                  <strong>Turno:</strong> {course.turn}
                </li>
              </ul>
            </div>

            <Vagas course={curso} />
          </div>
        </div>
      </div>
      <InfoCourse
        course={course.title}
        courseId={curso}
        discipline1={course.discipline1}
        discipline2={course.discipline2}
        discipline3={course.discipline3}
        discipline4={course.discipline4}
        discipline5={course.discipline5}
        discipline6={course.discipline6}
      />
      <Courses />
      <Footer />
    </main>
  )
}
