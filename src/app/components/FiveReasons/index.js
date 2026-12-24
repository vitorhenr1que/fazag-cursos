import {
  FaBriefcase,
  FaGraduationCap,
  FaHandsHelping,
  FaMicroscope,
} from 'react-icons/fa'
import { PiSealCheckFill } from 'react-icons/pi'
import styles from './style.module.scss'

const reasons = [
  {
    title: 'Quanto vou pagar?',
    text: 'Na página do curso que você escolheu, fale com a nossa equipe pelo WhatsApp para saber o valor da mensalidade e quais bolsas estão disponíveis.',
    icon: FaGraduationCap,
  },
  {
    title: 'Qual turno cabe na minha rotina?',
    text: 'Compare os turnos no catálogo. Se você trabalha, confirme com a equipe os horários de estágio e das aulas práticas.',
    icon: FaBriefcase,
  },
  {
    title: 'Como chegar ao campus?',
    text: 'O campus fica no Jardim Grimaldi, em Valença. Use o mapa no fim da página e confira o horário de volta para a sua cidade.',
    icon: PiSealCheckFill,
  },
  {
    title: 'Quais disciplinas vou estudar?',
    text: 'Abra a página do curso para consultar a matriz e perguntar em quais semestres começam as atividades práticas.',
    icon: FaMicroscope,
  },
  {
    title: 'Quais documentos preciso apresentar?',
    text: 'Os requisitos dependem da forma de ingresso. Na tela de inscrição, peça o edital pelo WhatsApp antes de preencher o cadastro.',
    icon: FaHandsHelping,
  },
]

export function FiveReasons() {
  return (
    <section className={styles.trueContainer} aria-labelledby="por-que-fazag">
      <div className={`container ${styles.containerReasons}`}>
        <div className={styles.heading}>
          <span>Perguntas frequentes</span>
          <h2 id="por-que-fazag">Antes de se inscrever</h2>
          <p>
            Compare os turnos, conheça as disciplinas e fale com a equipe sobre
            a rotina do curso que você quer fazer.
          </p>
        </div>

        <div className={styles.reasonsGrid}>
          {reasons.map((reason) => {
            const Icon = reason.icon

            return (
              <article className={styles.reasonCard} key={reason.title}>
                <div className={styles.iconsCircle}>
                  <Icon aria-hidden="true" />
                </div>
                <div className={styles.iconsParagraph}>
                  <h3>{reason.title}</h3>
                  <p>{reason.text}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
