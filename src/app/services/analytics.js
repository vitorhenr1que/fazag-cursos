// Keep campaign attribution within this tab. Never collect form values or raw searches.
export function track(event, details = {}) {
  const page = document.querySelector('main')
  let attribution = {}
  try {
    const params = new URLSearchParams(location.search)
    const tags = {}
    for (const key of ['utm_source', 'utm_medium', 'utm_campaign']) {
      const value = params.get(key)
      if (value && /^[a-z0-9_-]{1,80}$/i.test(value)) tags[key] = value
    }
    const stored = JSON.parse(
      sessionStorage.getItem('unifazag:origin') || 'null',
    )
    const current = Object.keys(tags).length ? tags : null
    const direct = { utm_source: 'direct' }
    if (document.referrer) {
      const referrer = new URL(document.referrer)
      if (referrer.origin !== location.origin)
        direct.utm_source = referrer.hostname
    }
    attribution = {
      journey_id: stored?.journey_id || crypto.randomUUID(),
      first_touch: stored?.first_touch || current || direct,
      last_touch: current || stored?.last_touch || direct,
    }
    sessionStorage.setItem('unifazag:origin', JSON.stringify(attribution))
  } catch {
    // Analytics must also work when browser storage is unavailable.
  }
  window.dataLayer ||= []
  window.dataLayer.push({
    event,
    page_path: location.pathname,
    period: '2027.1',
    ...attribution,
    course: page?.dataset.course || null,
    turn: page?.dataset.turn || null,
    admission: null,
    position: null,
    form: null,
    field: null,
    results: null,
    question: null,
    ...details,
  })
}
