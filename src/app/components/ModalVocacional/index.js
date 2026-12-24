import { ContactDialog } from '../ContactDialog'

export function ModalVocacional({
  courseOne,
  courseTwo,
  courseTree,
  courseIds,
}) {
  return (
    <ContactDialog
      form="quiz"
      title="Resultado do teste vocacional"
      action="Receber resultado por e-mail"
      details={{ courseOne, courseTwo, courseTree }}
      create="/api/teste-vocacional/create"
      send="/api/teste-vocacional/email"
      success={'/teste-enviado?cursos=' + courseIds.join(',')}
    />
  )
}
