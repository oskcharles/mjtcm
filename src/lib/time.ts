/** Date parts in a given time zone (default Singapore) so the server render matches most readers. */
export function partsIn(ms: number, timeZone = 'Asia/Singapore') {
  const f = new Intl.DateTimeFormat('en-GB', { timeZone, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', hourCycle: 'h23' })
  const p = Object.fromEntries(f.formatToParts(new Date(ms)).map((x) => [x.type, x.value]))
  return { year: +p.year, month: +p.month, day: +p.day, hour: +p.hour }
}
export const localParts = () => {
  const d = new Date()
  return { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate(), hour: d.getHours() }
}
export type Parts = ReturnType<typeof partsIn>
export const toDate = (p: Parts) => new Date(p.year, p.month - 1, p.day)
