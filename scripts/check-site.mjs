import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'

for (const lang of ['', 'es/']) {
  const html = readFileSync(`dist/${lang}index.html`, 'utf8')
  const sections = ['proyectos','charlas','recorrido','articulos','mapa','cv','sobre-mi','contacto']
  let pos = 0
  for (const id of sections) {
    const next = html.indexOf(`id="${id}"`)
    assert(next > pos, `Missing or misplaced ${id} in /${lang}`)
    pos = next
  }
  const links = [...html.matchAll(/\shref="([^"]+)"/g)].map(m => m[1])
  assert(links.includes('https://julietaansola.github.io/Te-llaman/'))
  const pdfs = new Set(links.filter(x => x.endsWith('.pdf')))
  assert.deepEqual([...pdfs], ['/Julieta-Ansola-Data-AI-Specialist.pdf'])
  const cv = html.split('id="cv"')[1].split('</section>')[0]
  assert.equal([...cv.matchAll(/href="[^"]+\.pdf"/g)].length, 1)
  assert.doesNotMatch(cv, /Teclab|English B2|Inglés B2/)
  for (const path of pdfs) assert.equal(readFileSync('dist'+path, 'latin1').slice(0,5), '%PDF-')
  for (const path of links.filter(x => /^\/(articles|es\/articulos)\//.test(x))) {
    assert(existsSync('dist'+path+'index.html'), path)
  }
  for (const path of links.filter(x => x.startsWith('#'))) {
    assert(html.includes(`id="${path.slice(1)}"`), path)
  }
}
