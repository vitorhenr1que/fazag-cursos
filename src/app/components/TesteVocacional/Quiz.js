'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { track } from '../../services/analytics'
import { Question } from './Question'
import { questions, suggest } from './questions'
import styles from '../../teste-vocacional/style.module.scss'
import { ModalVocacional } from '../ModalVocacional'
import { validAreas } from '../../services/quizEmail'

export function Quiz({ courses }) {
  const [answers, setAnswers] = useState(null)
  const step = answers?.length
  const heading = useRef(null)
  const finished = step === questions.length

  useEffect(() => {
    if (step === undefined) return
    heading.current?.focus()
    if (finished) track('result_view')
    else track('quiz_question', { question: step + 1 })
  }, [step, finished])

  function answer(areas) {
    if (step + 1 === questions.length) track('quiz_complete')
    setAnswers([...answers, areas])
  }

  if (answers && !finished) {
    return (
      <Question
        heading={heading}
        question={questions[step]}
        onAnswer={answer}
        currentQuestionIndex={step}
        questionIndex={questions.length}
      />
    )
  }

  const results = suggest(answers || [], courses)
  const areas = results.map(({ title }) => title.split(' (')[0])
  const canSend = validAreas(areas)

  return (
    <section className={styles.panel}>
      {finished ? (
        <>
          <h1 tabIndex={-1} ref={heading}>
            Cursos para explorar
          </h1>
          <p>
            Estas sugestões combinam com os interesses que você marcou. Em caso
            de empate, usamos a ordem alfabética.
          </p>
          <ol>
            {results.map(({ uid, title }) => (
              <li key={uid}>
                <Link
                  href={'/cursos/' + uid}
                  onClick={() =>
                    track('select_course', { course: uid, position: 'quiz' })
                  }
                >
                  {title} →
                </Link>
              </li>
            ))}
          </ol>
          {canSend && (
            <ModalVocacional
              courseOne={areas[0]}
              courseTwo={areas[1]}
              courseTree={areas[2]}
              courseIds={results.map((course) => course.uid)}
            />
          )}
          <button type="button" onClick={() => window.print()}>
            Imprimir ou salvar em PDF
          </button>
          <Link href="/#nossos-cursos">Comparar todos os cursos</Link>
        </>
      ) : (
        <>
          <h1>Teste vocacional</h1>
          <p>
            Responda a dez perguntas sobre o que você gosta de fazer. No fim,
            veja três sugestões de graduação sem precisar preencher um cadastro.
          </p>
          <p>
            Escolha a alternativa mais próxima dos seus interesses. Cada
            resposta soma um ponto aos cursos relacionados. Use o resultado como
            ponto de partida para conhecer as opções.
          </p>
          <button
            className={styles.start}
            onClick={() => {
              track('quiz_start')
              setAnswers([])
            }}
          >
            Iniciar o teste
          </button>
        </>
      )}
    </section>
  )
}
