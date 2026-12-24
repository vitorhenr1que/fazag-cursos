import { getCourses } from './services/courses'

export const dynamic = 'force-dynamic'

export default async function sitemap() {
  const courses = await getCourses()
  return ['/', '/matriculas', '/teste-vocacional', ...courses.map(course => '/cursos/' + course.uid)]
    .map(path => ({ url: 'https://matriculas.fazag.edu.br' + path }))
}
