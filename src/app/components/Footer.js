import Image from 'next/image'
import Link from 'next/link'
import { FiArrowUpRight } from 'react-icons/fi'
import logo from '../../../public/unifazag-white.png'
import styles from '../page.module.scss'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Image src={logo} width={210} alt="UNIFAZAG" />
      <Link href="/matriculas">
        Quero estudar na UNIFAZAG <FiArrowUpRight />
      </Link>
    </footer>
  )
}
