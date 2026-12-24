import { api } from '../../../services/api'
import { validContact } from '../../../services/validation'

export async function POST(request: Request) {
  const { nome, email, tel, course, ingresso, conheceu, city, bolsa } =
    (await request.json().catch(() => null)) ?? {}
  if (
    !validContact({ nome, email, tel }) ||
    !course ||
    !city?.trim?.() ||
    !ingresso
  ) {
    return Response.json(
      { error: 'Confira os campos obrigatórios.' },
      { status: 400 },
    )
  }
  try {
    await api.post('inscricao/create', {
      nome,
      email,
      tel,
      course,
      ingresso,
      conheceu,
      city,
      bolsa,
    })
    return Response.json({ ok: true })
  } catch {
    return Response.json({ error: 'Serviço indisponível.' }, { status: 502 })
  }
}
