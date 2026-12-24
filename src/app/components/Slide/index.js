'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiMaximize2, FiX } from 'react-icons/fi'
import styles from './style.module.scss'

const photos = [
  [
    '/photos/biblioteca02.jpg',
    'Biblioteca',
    'Alunas estudando em grupo na biblioteca',
  ],
  [
    '/photos/lab06.jpg',
    'Microscopia',
    'Microscópios nas bancadas do laboratório',
  ],
  ['/photos/labaula01.jpg', 'Aulas práticas', 'Turma de jaleco reunida em aula'],
  ['/hero/campus.webp', 'Campus em Valença', 'Fachada com o novo letreiro da UNIFAZAG'],
  [
    '/photos/lab03.jpeg',
    'Anatomia',
    'Esqueleto e modelos anatômicos no laboratório',
  ],
  [
    '/photos/labaula.jpg',
    'Estudo em grupo',
    'Alunas em atividade ao redor da mesa',
  ],
  [
    '/photos/colacao.jpg',
    'Colação de grau',
    'Formanda recebendo o carinho da família',
  ],
]

export function Slide() {
  const [current, setCurrent] = useState(0)
  const dialog = useRef(null)
  const touch = useRef(null)
  const [src, title, alt] = photos[current]
  const indexAt = (offset) => (current + offset + photos.length) % photos.length

  function controls() {
    return (
      <div className={styles.controls}>
        <span aria-live="polite" aria-atomic="true">
          <span className={styles.hidden}>{title}, foto </span>
          <b>{String(current + 1).padStart(2, '0')}</b> /{' '}
          {String(photos.length).padStart(2, '0')}
        </span>
        <button
          aria-label="Foto anterior"
          onClick={() => setCurrent(indexAt(-1))}
        >
          <FiArrowLeft />
        </button>
        <button
          aria-label="Próxima foto"
          onClick={() => setCurrent(indexAt(1))}
        >
          <FiArrowRight />
        </button>
      </div>
    )
  }

  const gestures = {
    onTouchStart(event) {
      touch.current = event.touches[0]
    },
    onTouchEnd(event) {
      const start = touch.current
      const end = event.changedTouches[0]
      if (!start || !end) return
      const dx = end.clientX - start.clientX
      if (Math.abs(dx) > Math.max(45, Math.abs(end.clientY - start.clientY))) {
        setCurrent(indexAt(dx < 0 ? 1 : -1))
      }
    },
  }

  return (
    <section
      className={styles.gallery}
      aria-labelledby="fotos-fazag"
      aria-roledescription="carrossel"
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') setCurrent(indexAt(1))
        if (event.key === 'ArrowLeft') setCurrent(indexAt(-1))
      }}
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <h2 id="fotos-fazag">
            Conheça o campus em <em>Valença</em>
          </h2>
          {controls()}
        </div>
        <div className={styles.track} {...gestures}>
          {[0, 1, 2].map((offset) => {
            const index = indexAt(offset)
            const [path, caption, description] = photos[index]
            return (
              <button
                key={offset}
                aria-label={`Ampliar foto de ${caption}`}
                onClick={() => {
                  setCurrent(index)
                  dialog.current.showModal()
                }}
              >
                <Image
                  key={path}
                  src={path}
                  alt={description}
                  fill
                  sizes="(max-width: 680px) 90vw, (max-width: 960px) 45vw, 410px"
                />
                <span>{caption}</span>
                <FiMaximize2 />
              </button>
            )
          })}
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label="Foto ampliada"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close()
        }}
      >
        <button
          className={styles.close}
          aria-label="Fechar foto"
          onClick={() => dialog.current.close()}
        >
          <FiX />
        </button>
        <div className={styles.large} {...gestures}>
          <Image src={src} fill sizes="94vw" alt={alt} />
        </div>
        <div className={styles.caption}>
          <strong>{title}</strong>
          {controls()}
        </div>
      </dialog>
    </section>
  )
}
