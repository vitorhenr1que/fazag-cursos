import { Catalog } from './Course'

export function Courses({ courses }) {
  return (
    <Catalog
      courses={courses.map(({ uid, title, image, grau, duration, turn }) => ({
        uid,
        title,
        image,
        grau,
        duration,
        turn,
      }))}
    />
  )
}
