import { Confirmation } from '../components/Confirmation'
import { getCourses } from '../services/courses'

export default async function Matriz({ searchParams }) {
  const { curso } = await searchParams
  const courses = (await getCourses()).filter((item) => item.uid === curso)
  return (
    <Confirmation title="Matriz enviada por e-mail" courses={courses}>
      Confira a caixa de entrada e a pasta de spam para encontrar o link da
      matriz curricular.
    </Confirmation>
  )
}
