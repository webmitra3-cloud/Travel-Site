const escapePdfText = (value = '') =>
  String(value)
    .replaceAll('\\', '\\\\')
    .replaceAll('(', '\\(')
    .replaceAll(')', '\\)')
    .replaceAll('\r', ' ')
    .replaceAll('\n', ' ')

const wrapText = (text, maxLength = 88) => {
  const words = String(text || '').split(/\s+/).filter(Boolean)
  if (!words.length) return ['']

  const lines = []
  let current = ''

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word
    if (candidate.length <= maxLength) {
      current = candidate
    } else {
      if (current) lines.push(current)
      current = word
    }
  }

  if (current) lines.push(current)
  return lines
}

export const buildSimplePdf = (rawLines = []) => {
  const flattenedLines = rawLines.flatMap((line) => wrapText(line))
  const linesPerPage = 40
  const pages = []

  for (let index = 0; index < flattenedLines.length; index += linesPerPage) {
    pages.push(flattenedLines.slice(index, index + linesPerPage))
  }

  if (!pages.length) {
    pages.push(['No data available'])
  }

  const maxId = 3 + pages.length * 2
  const fontObjectId = maxId
  const objects = {}

  objects[1] = '<< /Type /Catalog /Pages 2 0 R >>'
  objects[2] = `<< /Type /Pages /Count ${pages.length} /Kids [${pages
    .map((_, pageIndex) => `${3 + pageIndex * 2} 0 R`)
    .join(' ')}] >>`

  pages.forEach((pageLines, pageIndex) => {
    const pageObjectId = 3 + pageIndex * 2
    const contentObjectId = 4 + pageIndex * 2
    const commands = ['BT', '/F1 11 Tf']
    let cursorY = 760

    pageLines.forEach((line) => {
      commands.push(`1 0 0 1 42 ${cursorY} Tm (${escapePdfText(line)}) Tj`)
      cursorY -= 18
    })

    commands.push('ET')

    const stream = commands.join('\n')

    objects[pageObjectId] =
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${fontObjectId} 0 R >> >> /Contents ${contentObjectId} 0 R >>`
    objects[contentObjectId] =
      `<< /Length ${Buffer.byteLength(stream, 'utf8')} >>\nstream\n${stream}\nendstream`
  })

  objects[fontObjectId] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'

  let pdf = '%PDF-1.4\n'
  const offsets = [0]

  for (let objectId = 1; objectId <= maxId; objectId += 1) {
    offsets[objectId] = Buffer.byteLength(pdf, 'utf8')
    pdf += `${objectId} 0 obj\n${objects[objectId]}\nendobj\n`
  }

  const xrefOffset = Buffer.byteLength(pdf, 'utf8')
  pdf += `xref\n0 ${maxId + 1}\n`
  pdf += '0000000000 65535 f \n'

  for (let objectId = 1; objectId <= maxId; objectId += 1) {
    pdf += `${String(offsets[objectId]).padStart(10, '0')} 00000 n \n`
  }

  pdf += `trailer\n<< /Size ${maxId + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`

  return Buffer.from(pdf, 'utf8')
}
