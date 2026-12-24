import test from 'node:test'
import assert from 'node:assert/strict'
import {
  questions,
  suggest,
} from '../src/app/components/TesteVocacional/questions.js'
import { validAreas } from '../src/app/services/quizEmail.js'
import { validPhone, hasEssay } from '../src/app/services/validation.js'
import { hasCurriculum } from '../src/app/services/curriculum.js'

const ids = questions[0].options.flatMap((option) => option.areas).sort()
const catalog = ids.map((uid) => ({ uid, title: uid }))

test('Cada curso participa de cada pergunta uma vez e pode liderar o resultado', () => {
  assert.equal(questions.length, 10)
  assert.equal(new Set(ids).size, 16)
  for (const question of questions) {
    assert.deepEqual(question.options.flatMap((o) => o.areas).sort(), ids)
  }
  for (const uid of ids) {
    const answers = questions.map(
      (q) => q.options.find((o) => o.areas.includes(uid)).areas,
    )
    const result = suggest(answers, catalog)
    assert.equal(result.length, 3)
    assert.equal(result[0].uid, uid)
  }
})

test('Empates usam ordem alfabética e cursos ausentes ficam fora', () => {
  assert.deepEqual(
    suggest(
      [['b', 'a', 'c']],
      [
        { uid: 'b', title: 'B' },
        { uid: 'a', title: 'A' },
      ],
    ).map((c) => c.uid),
    ['a', 'b'],
  )
})

test('O modelo de e-mail exige três áreas distintas e disponíveis', () => {
  assert.ok(
    validAreas(['Administração', 'Ciências Contábeis', 'Engenharia Civil']),
  )
  assert.ok(!validAreas(['Administração', 'Administração', 'Engenharia Civil']))
  assert.ok(!validAreas(['Administração', 'Direito', 'Engenharia Civil']))
})

test('Contato parcial e redação vazia são inválidos', () => {
  for (const phone of ['71', '(71) ', '7591234567', '75812345678'])
    assert.ok(!validPhone(phone))
  assert.ok(validPhone('(75) 91234-5678'))
  assert.ok(validPhone('75912345678'))
  assert.ok(!hasEssay('<p><br>&nbsp;</p>'))
  assert.ok(hasEssay('<p>Redação</p>'))
})

test('Só oferece matriz aprovada quando o endereço responde com PDF', async (t) => {
  const original = process.env.APPROVED_CURRICULA
  t.after(() => {
    if (original === undefined) delete process.env.APPROVED_CURRICULA
    else process.env.APPROVED_CURRICULA = original
  })
  process.env.APPROVED_CURRICULA = 'enfermagem'
  const request = t.mock.method(
    globalThis,
    'fetch',
    async () => new Response(null, { status: 404 }),
  )
  assert.equal(await hasCurriculum('direito'), false)
  assert.equal(request.mock.callCount(), 0)
  assert.equal(await hasCurriculum('enfermagem'), false)
  request.mock.mockImplementation(async () => new Response('Página HTML'))
  assert.equal(await hasCurriculum('enfermagem'), false)
  request.mock.mockImplementation(
    async () =>
      new Response(null, { headers: { 'content-type': 'application/pdf' } }),
  )
  assert.equal(await hasCurriculum('enfermagem'), true)
})
