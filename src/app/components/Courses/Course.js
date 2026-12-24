'use client'

import { useState } from 'react'
import Link from 'next/link'
import { PrismicNextImage } from '@prismicio/next'
import { FiArrowUpRight, FiSearch } from 'react-icons/fi'
import styles from './styles.module.scss'

function normalize(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
}

export function Catalog({ courses }) {
  const [query, setQuery] = useState('')
  const matches = courses.filter(course => normalize(course.title).includes(normalize(query)))
  return (
    <section id="nossos-cursos" className={styles.catalog}>
      <div className={styles.heading}>
        <h2>Nossos <em>cursos</em></h2>
        <label>
          <FiSearch />
          <input type="search" placeholder="Buscar curso" aria-label="Buscar curso"
            value={query} onChange={event => setQuery(event.target.value)} />
        </label>
      </div>
      <div className={styles.grid}>
        {matches.map(({ uid, title, image, grau, duration }) => (
          <Link key={uid} href={`/cursos/${uid}`}>
            <PrismicNextImage field={image} alt="" sizes="(max-width:600px) 90vw, (max-width:960px) 44vw, 300px" />
            <div>
              <span>{[grau, duration].filter(Boolean).join(' • ')}</span>
              <h3>{title.replace(/ \(.*\)$/, '')} <FiArrowUpRight /></h3>
            </div>
          </Link>
        ))}
      </div>
      {!matches.length && <p role="status">Nenhum curso encontrado. Tente outro nome.</p>}
    </section>
  )
}
