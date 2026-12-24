import { api } from '../../../services/api'
import { validContact, hasEssay } from '../../../services/validation'
import juice from 'juice'

export async function POST(request: Request) {
  const { nome, email, tel, course, ingresso, conheceu, city, bolsa, text } =
    (await request.json().catch(() => null)) ?? {}
  if (
    !validContact({ nome, email, tel }) ||
    !course ||
    !city?.trim?.() ||
    !ingresso ||
    (ingresso === 'Vestibular Online' && !hasEssay(text))
  ) {
    return Response.json(
      { error: 'Confira os campos obrigatórios.' },
      { status: 400 },
    )
  }
  try {
    await api.post('inscricao/sendmail', {
      nome,
      email,
      tel,
      course,
      ingresso,
      conheceu,
      city,
      bolsa,
      text: ingresso === 'Vestibular Online' ? juice(text) : '<p> </p>',
    })
    return Response.json({ ok: true })
  } catch {
    return Response.json({ error: 'Serviço indisponível.' }, { status: 502 })
  }
}
