import Link from 'next/link'
import { LiaWhatsapp } from 'react-icons/lia'
import styles from './style.module.scss'

export function Vagas({ course: { uid, title, turn } }) {
  const message = `Olá! Tenho interesse em ${title} em Valença${turn ? ' (' + turn + ')' : ''}. Há vagas para 2027.1? Qual é a mensalidade e quais bolsas estão disponíveis?`
  return (
    <div className={styles.actions}>
      <Link href={`/matriculas?curso=${uid}`}>Inscrever-me em {title}</Link>
      <a
        target="_blank"
        rel="noopener noreferrer"
        id="click_whatsapp"
        data-position="valores"
        href={`https://api.whatsapp.com/send?phone=5575981048077&text=${encodeURIComponent(message)}`}
      >
        <LiaWhatsapp aria-hidden="true" size={26} /> Vagas, mensalidade e bolsas
        pelo WhatsApp
      </a>
    </div>
  )
}
