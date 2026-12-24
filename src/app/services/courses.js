import { cache } from 'react'
import { getClient } from './prismic'

export const getCourses = cache(async () => {
  const documents = await getClient().getAllByType('courses')
  return documents
    .filter(({ uid, data }) => uid && data.title?.trim())
    .map(({ uid, data }) => {
      // Older records sometimes store the duration in the degree field.
      const misplaced = /^\d+(?:[.,]\d+)?\s+(anos?|semestres?)$/i.test(
        data.grau?.trim(),
      )
      return {
        ...data,
        title: data.title.trim(),
        uid,
        // In 2027.1 all four Qualinfo admissions forms list only the evening intake.
        turn:
          uid === 'psicologia' && data.turn === 'Vespertino e Noturno'
            ? 'Noturno'
            : data.turn,
        grau: misplaced ? null : data.grau,
        duration: data.duration || (misplaced ? data.grau : null),
      }
    })
    .sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'))
})
