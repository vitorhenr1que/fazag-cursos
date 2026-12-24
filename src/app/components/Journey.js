'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { track } from '../services/analytics'

export function Journey() {
  const path = usePathname()
  useEffect(() => {
    track('view_site_page')
    if (
      path.startsWith('/cursos/') &&
      document.querySelector('main[data-course]')
    )
      track('view_course')
    function click(event) {
      const link = event.target.closest('a')
      if (!link) return
      const position =
        link.dataset.position ||
        link.closest('header, footer, section, main')?.tagName.toLowerCase()
      if (link.hostname === 'api.whatsapp.com')
        track('click_whatsapp', { position })
      if (link.dataset.admission) {
        const admission = link.dataset.admission
        track(
          admission === 'resume' ? 'resume_application' : 'select_admission',
          { admission },
        )
        track('portal_outbound', { admission })
      }
      if (link.pathname === '/matriculas')
        track('click_admission', { position })
    }
    document.addEventListener('click', click)
    return () => document.removeEventListener('click', click)
  }, [path])
  return null
}
