import { ContactDialog } from '../ContactDialog'

export function ModalMatriz({ course, courseId }) {
  return (
    <ContactDialog
      form="matriz"
      title={'Matriz curricular de ' + course}
      action="Receber matriz por e-mail"
      details={{ course, courseId }}
      create="/api/leads"
      send="/api/nodemailer"
      success={'/matriz-enviada?curso=' + encodeURIComponent(courseId)}
    />
  )
}
