import { validAreas } from '../../../services/quizEmail'
import { api } from '../../../services/api'
import { validContact } from '../../../services/validation'

export async function POST(request: Request) {
  const { nome, email, tel, courseOne, courseTwo, courseTree } =
    (await request.json().catch(() => null)) ?? {}
  if (
    !validContact({ nome, email, tel }) ||
    !validAreas([courseOne, courseTwo, courseTree])
  ) {
    return Response.json(
      { error: 'Confira os campos obrigatórios.' },
      { status: 400 },
    )
  }
  try {
    await api.post('teste-vocacional/nodemailer', {
      nome,
      email,
      tel,
      courseOne,
      courseTwo,
      courseTree,
    })
    return Response.json({ ok: true })
  } catch {
    return Response.json({ error: 'Serviço indisponível.' }, { status: 502 })
  }
}
