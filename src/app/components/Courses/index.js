import { getClient } from '../../services/prismic'
import { Catalog } from './Course'

export async function Courses() {
  const documents = await getClient().getAllByType('courses')
  const courses = documents.map(({ uid, data: { title, image, grau, duration } }) =>
    ({ uid, title, image, grau, duration })
  ).sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'))

  return <Catalog courses={courses} />
}
