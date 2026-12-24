import { useState } from 'react'
import { validPhone } from '../services/validation'

export function Phone({ className }) {
  const [error, setError] = useState(false)
  function check(input) {
    const invalid = !validPhone(input.value)
    input.setCustomValidity(
      invalid ? 'Informe o celular com DDD e nove dígitos.' : '',
    )
    return invalid
  }
  return (
    <>
      <input
        className={className}
        inputMode="numeric"
        type="tel"
        autoComplete="tel-national"
        name="tel"
        id="tel"
        placeholder="(00) 00000-0000"
        required
        aria-invalid={error}
        aria-describedby={error ? 'tel-error' : undefined}
        onInvalid={() => setError(true)}
        onChange={(e) => {
          if (!check(e.target)) setError(false)
        }}
        onBlur={({ target }) => {
          const digits = target.value.replace(/[^0-9]/g, '')
          if (/^[+0-9() .-]+$/.test(target.value)) {
            const national = digits.length === 13 && digits.startsWith('55')
              ? digits.slice(2) : digits
            if (validPhone(national)) {
              target.value = national.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3')
            }
          }
          setError(check(target))
        }}
      />
      {error && (
        <small id="tel-error" role="alert">
          Informe o DDD e os nove dígitos do celular. Exemplo (75) 91234-5678.
        </small>
      )}
    </>
  )
}
