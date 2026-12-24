'use client'

import { track } from '../../services/analytics'
import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { PrismicNextImage } from '@prismicio/next'
import { FiArrowUpRight, FiSearch } from 'react-icons/fi'
import styles from './styles.module.scss'

function normalize(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

export function Catalog({ courses }) {
  const [query, setQuery] = useState('')
  const [turn, setTurn] = useState('')
  const turns = [
    ...new Set(courses.flatMap((course) => course.turn?.split(' e ') || [])),
  ]
  const matches = courses.filter(
    (course) =>
      normalize(course.title).includes(normalize(query)) &&
      (!turn || course.turn?.split(' e ').includes(turn)),
  )
  const catalog = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        track('view_catalog')
        observer.disconnect()
      }
    })
    observer.observe(catalog.current)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!query.trim() && !turn) return
    const timer = setTimeout(
      () =>
        track('search_course', { results: matches.length, turn: turn || null }),
      450,
    )
    return () => clearTimeout(timer)
  }, [query, turn, matches.length])
  return (
    <section ref={catalog} id="nossos-cursos" className={styles.catalog}>
      <div className={styles.heading}>
        <h2>
          Nossos <em>cursos</em>
        </h2>
        <label>
          <FiSearch />
          <input
            type="search"
            placeholder="Buscar curso"
            aria-label="Buscar curso"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </div>
      <div
        className={styles.filters}
        role="group"
        aria-label="Filtrar por turno"
      >
        {['', ...turns].map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setTurn(value)}
            aria-pressed={turn === value}
          >
            {value || 'Todos os turnos'}
          </button>
        ))}
        <span role="status">
          {matches.length} {matches.length === 1 ? 'curso' : 'cursos'}
        </span>
      </div>
      <p>
        Ainda em dúvida?{' '}
        <Link href="/teste-vocacional">Faça o teste vocacional</Link>
      </p>
      <div className={styles.grid}>
        {matches.map(({ uid, title, image, grau, duration, turn }) => (
          <Link
            key={uid}
            onClick={() => track('select_course', { course: uid, turn })}
            href={`/cursos/${uid}`}
          >
            <PrismicNextImage
              field={image}
              alt=""
              sizes="(max-width:600px) 90vw, (max-width:960px) 44vw, 300px"
            />
            <div>
              <span>
                {[title.includes('(') ? null : grau, duration, turn]
                  .filter(Boolean)
                  .join(' • ')}
              </span>
              <h3>
                {title} <FiArrowUpRight />
              </h3>
            </div>
          </Link>
        ))}
      </div>
      {!matches.length && (
        <p role="status">
          Nenhum curso encontrado. Tente outro nome ou{' '}
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setTurn('')
            }}
          >
            veja todos os cursos
          </button>
          .
        </p>
      )}
    </section>
  )
}
