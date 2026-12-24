import { hasCurriculum } from '../../services/curriculum'
import { getCourses } from '../../services/courses'
import { api } from '../../services/api'
import { validContact } from '../../services/validation'

export async function POST(request: Request) {
  const { nome, email, tel, courseId } =
    (await request.json().catch(() => null)) ?? {}
  if (!validContact({ nome, email, tel })) {
    return Response.json(
      { error: 'Confira os campos obrigatórios.' },
      { status: 400 },
    )
  }
  try {
    if (!(await hasCurriculum(courseId))) {
      return Response.json({ error: 'Matriz indisponível.' }, { status: 409 })
    }
    const course = (await getCourses()).find(
      (item) => item.uid === courseId,
    )?.title
    if (!course)
      return Response.json({ error: 'Curso inválido.' }, { status: 400 })
    await api.post('leads/leadsmail', { nome, email, tel, course, courseId })
    return Response.json({ ok: true })
  } catch {
    return Response.json({ error: 'Serviço indisponível.' }, { status: 502 })
  }
}
