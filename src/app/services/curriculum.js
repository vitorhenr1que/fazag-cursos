// The external mail template links to this exact path. Only enable reviewed PDFs.
export async function hasCurriculum(uid) {
  const approved = process.env.APPROVED_CURRICULA?.split(',').map((id) =>
    id.trim(),
  )
  if (!approved?.includes(uid) || !/^[a-z0-9-]+$/.test(uid)) return false
  try {
    const response = await fetch(
      'https://fazag.edu.br/static/matrizes/' + uid + '.pdf',
      {
        method: 'HEAD',
        signal: AbortSignal.timeout(3000),
      },
    )
    return (
      response.ok &&
      response.headers.get('content-type')?.startsWith('application/pdf')
    )
  } catch {
    return false
  }
}
