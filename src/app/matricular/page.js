import { getCourses } from '../services/courses'
import Form from './Form'

export const metadata = { robots: { index: false }, title: 'Formulário de inscrição | UNIFAZAG' }

export default async function Matricular() {
  return <Form courses={(await getCourses()).map(course => course.title)} />
}
