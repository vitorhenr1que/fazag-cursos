import styles from './style.module.scss'
import { ModalMatriz } from '../ModalMatriz'

export function InfoCourse({
  course,
  courseId,
  discipline1,
  discipline2,
  discipline3,
  discipline4,
  discipline5,
  discipline6,
}) {
  const disciplines = [
    discipline1,
    discipline2,
    discipline3,
    discipline4,
    discipline5,
    discipline6,
  ].filter(Boolean)
  return (
    <section className={styles.curriculum} aria-labelledby="matriz">
      <div>
        <h2 id="matriz">
          Matriz <em>curricular</em>
        </h2>
        <p>Conheça algumas das disciplinas de {course}.</p>
      </div>
      <ul>
        {disciplines.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
      <ModalMatriz course={course} courseId={courseId} />
    </section>
  )
}
