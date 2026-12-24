// Keys supported by the external email template.
export const emailAreas = [
  'Administração',
  'Ciências Contábeis',
  'Educação Física',
  'Engenharia Civil',
  'Estética e Cosmética',
  'Enfermagem',
  'Farmácia',
  'Fisioterapia',
  'Nutrição',
  'Pedagogia',
  'Psicologia',
  'Serviço Social',
]

export function validAreas(areas) {
  return (
    new Set(areas).size === 3 &&
    areas.every((area) => emailAreas.includes(area))
  )
}
