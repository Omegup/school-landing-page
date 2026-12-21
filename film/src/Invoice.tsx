import { useContext, useLayoutEffect, useRef } from 'react'
import { LanguageContext } from './tour'
import { portrait } from './portraits'
import { pupil } from './cast'
import { art } from './ui'
// The template is composed at build time by the actual Forfellow invoice components.
export function Invoice({ student }: { student: string }) {
  const language = useContext(LanguageContext)
  const node = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const paper = document.getElementById('print-' + language)
    if (!(paper instanceof HTMLTemplateElement) || !node.current) return
    const contents = document.importNode(paper.content, true)
    for (const photo of contents.querySelectorAll('img'))
      photo.src = photo.dataset.asset === 'logo' ? art.logo : portrait(pupil)
    for (const name of contents.querySelectorAll('[class*="studentName-"]')) {
      // The print view puts a pupil avatar before the name in the same cell.
      if (name.lastChild?.nodeType === Node.TEXT_NODE) name.lastChild.textContent = student
    }
    node.current.replaceChildren(contents)
  }, [language, student])
  return <div ref={node} />
}
