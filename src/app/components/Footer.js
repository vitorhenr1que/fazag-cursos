import Image from 'next/image'
import Link from 'next/link'
import { FiArrowUpRight } from 'react-icons/fi'
import logo from '../../../public/unifazag-white.png'
import styles from '../page.module.scss'

export function Footer({ course }) {
  return (
    <footer className={styles.footer}>
      <Image src={logo} width={210} alt="UNIFAZAG" />
      <address>
        Rua A, s/n, Jardim Grimaldi
        <br />
        Valença, BA • 45400-000
        <br />
        <a
          href="https://www.google.com/maps/search/?api=1&query=FAZAG+Valenca+Bahia"
          target="_blank"
          rel="noopener noreferrer"
        >
          Como chegar ↗
        </a>
      </address>
      <Link href={course ? '/matriculas?curso=' + course : '/matriculas'}>
        Quero estudar na UNIFAZAG <FiArrowUpRight />
      </Link>
    </footer>
  )
}
