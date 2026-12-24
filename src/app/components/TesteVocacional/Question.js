import styles from './question.module.scss'

const latters = ['A', 'B', 'C', 'D', 'E', 'F']
export function Question({
  heading,
  question,
  onAnswer,
  currentQuestionIndex,
  questionIndex,
}) {
  return (
    <div className={`${styles.questionContainer}`}>
      <span aria-live="polite">
        Pergunta {currentQuestionIndex + 1} de {questionIndex}
      </span>
      <h1 ref={heading} tabIndex={-1}>
        {question.question}
      </h1>
      {question.options.map((option, index) => (
        /*MAP criando todos os botões de resposta da questão recebida*/
        <button
          className={`${styles.questionOption}`}
          key={index}
          onClick={() => onAnswer(option.areas)}
        >
          <span className={styles.circleLatter}>{latters[index]}</span>
          <span className={styles.textQuestion}>{option.answer}</span>
        </button>
      ))}
    </div>
  )
}
