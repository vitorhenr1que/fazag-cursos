import { Confirmation } from '../components/Confirmation'

export default async function InscricaoEnviada({ searchParams }) {
  const { ingresso } = await searchParams
  const essay = ingresso === 'Vestibular Online'
  return (
    <Confirmation
      title={essay ? 'Inscrição e redação enviadas' : 'Inscrição enviada'}
      admission
    >
      Acompanhe seu e-mail para receber as próximas orientações da UNIFAZAG.
    </Confirmation>
  )
}
