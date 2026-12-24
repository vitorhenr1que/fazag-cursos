import { getCourses } from '../services/courses'
import { Quiz } from '../components/TesteVocacional/Quiz'

export default async function TesteVocacional() {
  const courses = await getCourses()
  return <Quiz courses={courses.map(({ uid, title }) => ({ uid, title }))} />
}
