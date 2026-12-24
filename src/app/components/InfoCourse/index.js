import styles from './style.module.scss'
import { ModalMatriz } from '../ModalMatriz'
import { hasCurriculum } from '../../services/curriculum'

export async function InfoCourse({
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
  ]
    .filter((name) => typeof name === 'string' && name.trim())
    .filter(
      (name) =>
        courseId !== 'fisioterapia' || !/^Enfermagem/i.test(name.trim()),
    )
    .map((name) =>
      name
        .replace('Liderença', 'Liderança')
        .replace('Farmaceutica', 'Farmacêutica')
        .replace('Hidraúlicos', 'Hidráulicos')
        .replace('Criativade', 'Criatividade'),
    )
  const available = await hasCurriculum(courseId)
  const message =
    'Olá! Gostaria de consultar a matriz curricular de ' +
    course +
    ' para 2027.1 em Valença.'

  return (
    <section className={styles.curriculum} aria-labelledby="matriz">
      <div>
        <h2 id="matriz">
          Matriz <em>curricular</em>
        </h2>
        {disciplines.length > 0 && (
          <p>Conheça algumas das disciplinas de {course}.</p>
        )}
      </div>
      {disciplines.length > 0 && (
        <ul>
          {disciplines.map((name, index) => (
            <li key={index}>{name}</li>
          ))}
        </ul>
      )}
      {available ? (
        <ModalMatriz course={course} courseId={courseId} />
      ) : (
        <a
          data-position="matriz"
          target="_blank"
          rel="noopener noreferrer"
          href={
            'https://api.whatsapp.com/send?phone=5575981048077&text=' +
            encodeURIComponent(message)
          }
        >
          Consultar matriz de {course} pelo WhatsApp ↗
        </a>
      )}
    </section>
  )
}
