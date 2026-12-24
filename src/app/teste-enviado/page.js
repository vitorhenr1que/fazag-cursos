import { Confirmation } from '../components/Confirmation'
import { getCourses } from '../services/courses'

export default async function TesteEnviado({ searchParams }) {
  const { cursos } = await searchParams
  const catalog = await getCourses()
  const ids = typeof cursos === 'string' ? cursos.split(',').slice(0, 3) : []
  const suggestions = [...new Set(ids)]
    .map((uid) => catalog.find((item) => item.uid === uid))
    .filter(Boolean)
  return (
    <Confirmation title="Resultado enviado por e-mail" courses={suggestions}>
      Confira a caixa de entrada e a pasta de spam. Você também pode explorar os
      cursos por aqui.
    </Confirmation>
  )
}
