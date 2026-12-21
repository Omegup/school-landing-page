import { mother, pupil, tutor } from './cast'

// Build each avatar just once, even when the register is moving at 60 fps.
const portraits = new Map([pupil, mother, tutor].map((name) => [name, draw(name)]))
export const portrait = (name: string) => portraits.get(name) ?? ''
function draw(name: string) {
  const child = name === pupil
  const parent = name === mother
  const teacher = name === tutor
  const sky = child ? '#ffdd87' : parent ? '#b6edef' : '#bcd9ff'
  const shirt = child ? '#007f90' : parent ? '#7545b2' : '#e84e47'
  const skin = teacher ? '#c77546' : child ? '#ffb37c' : '#f39c6a'
  const hair = teacher ? '#47213b' : '#39233c'
  const curls = child
    ? '<circle cx="24" cy="26" r="14"/><circle cx="75" cy="26" r="14"/><circle cx="19" cy="52" r="14"/><circle cx="81" cy="52" r="14"/><circle cx="22" cy="70" r="13"/><circle cx="78" cy="70" r="13"/>'
    : '<circle cx="64" cy="14" r="15"/>'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 100 100">
    <rect width="100" height="100" fill="${sky}"/>
    <g fill="${hair}"><rect x="16" y="6" width="68" height="78" rx="33"/>${curls}</g>
    <path d="M8 104Q12 77 50 77T92 104" fill="${shirt}"/>
    <path d="M30 79Q50 72 70 79L59 94L50 86L41 94Z" fill="#fff8e9"/>
    <path d="M41 67V80Q50 92 59 80V67" fill="${skin}"/>
    <path d="M41 69V77Q53 82 59 74V69" fill="#9b4545" opacity=".45"/>
    <g fill="${skin}"><circle cx="23" cy="52" r="7"/><circle cx="77" cy="52" r="7"/>
      <rect x="24" y="16" width="52" height="59" rx="25"/></g>
    <path d="M21 47Q30 43 39 28Q54 43 79 39Q76 12 50 11Q23 11 21 47" fill="${hair}"/>
    <g fill="none" stroke="${hair}" stroke-width="2.7" stroke-linecap="round">
      <path d="M32 44Q36 41 41 43M59 43Q64 41 68 44"/><path d="M43 62Q50 70 57 62"/></g>
    <g fill="${hair}"><ellipse cx="37" cy="50" rx="2.4" ry="3.2"/><ellipse cx="63" cy="50" rx="2.4" ry="3.2"/></g>
    <path d="M50 50L47 56L51 57" stroke="#b55143" stroke-width="2" stroke-linecap="round" fill="none"/>
    <g fill="#f06450" opacity=".58"><ellipse cx="32" cy="58" rx="5" ry="3"/><ellipse cx="68" cy="58" rx="5" ry="3"/></g>
    ${child ? '<path d="M23 31Q51 -7 77 31" stroke="#fc5f62" fill="none" stroke-width="5" stroke-linecap="round"/><path d="M63 21L63 9L74 18L85 11V26L74 22L66 29Z" fill="#fc5f62"/><circle cx="74" cy="20" r="4" fill="#fff1dc"/>' : '<g fill="#ffda62"><circle cx="21" cy="59" r="4"/><circle cx="79" cy="59" r="4"/></g>'}
    ${teacher ? '<g fill="none" stroke="#251a30" stroke-width="2.8"><circle cx="36" cy="50" r="10"/><circle cx="64" cy="50" r="10"/><path d="M46 49Q50 46 54 49"/></g>' : ''}
  </svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}
