'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'
import logo from '../../../../public/unifazag.png'
import styles from './style.module.scss'

const links = [
  ['Início', '/'],
  ['Cursos', '/#nossos-cursos'],
  ['Formas de ingresso', '/matriculas'],
  ['Campus', '/#fotos-fazag'],
  ['Teste vocacional', '/teste-vocacional'],
  [
    'WhatsApp',
    'https://api.whatsapp.com/send?phone=5575981048077&text=Ol%C3%A1,%20gostaria%20de%20tirar%20algumas%20d%C3%BAvidas',
  ],
]

export function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const course = pathname.match(/^\/cursos\/([^/]+)$/)?.[1]
  const admission = course ? '/matriculas?curso=' + course : '/matriculas'
  return (
    <header
      className={styles.header}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false)
      }}
    >
      <nav
        aria-label="Navegação principal"
        onClick={(event) => {
          if (event.target.closest('a')) setOpen(false)
        }}
      >
        <Link href="/">
          <Image priority src={logo} alt="UNIFAZAG" width={195} />
        </Link>
        <div className={styles.links} id="menu" data-open={open}>
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={
                href === '/matriculas'
                  ? pathname === href
                    ? '#ingresso'
                    : admission
                  : href
              }
              aria-current={pathname === href ? 'page' : undefined}
              target={href.startsWith('https') ? '_blank' : undefined}
              rel="noopener noreferrer"
            >
              {label}
            </Link>
          ))}
        </div>
        <Link
          href={pathname === '/matriculas' ? '#ingresso' : admission}
          className={styles.button}
        >
          Inscreva-se <FiArrowUpRight />
        </Link>
        <button
          aria-expanded={open}
          aria-controls="menu"
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>
    </header>
  )
}
