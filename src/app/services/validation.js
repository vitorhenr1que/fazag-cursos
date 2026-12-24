export function validPhone(value) {
  return (
    typeof value === 'string' &&
    /^(?:\([1-9]\d\) 9\d{4}-\d{4}|[1-9]\d9\d{8})$/.test(value)
  )
}

export function validContact({ nome, email, tel }) {
  return (
    typeof nome === 'string' &&
    nome.trim() &&
    typeof email === 'string' &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    validPhone(tel)
  )
}

export function hasEssay(text) {
  return (
    typeof text === 'string' &&
    /[a-zÀ-ú]/i.test(text.replace(/<[^>]*>|&nbsp;|&#160;/gi, ''))
  )
}
