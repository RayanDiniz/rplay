// Confere se cada filme do catálogo cumpre as regras do RPlay antes de publicar.
// Uso: npm run checar-catalogo
import { readFileSync } from 'node:fs'

const filmes = JSON.parse(readFileSync(new URL('../src/data/filmes.json', import.meta.url)))
const canais = JSON.parse(readFileSync(new URL('../src/data/canais.json', import.meta.url)))
const anoAtual = new Date().getFullYear()
const erros = []
const ids = new Set()

for (const f of filmes) {
  const nome = f.id || f.titulo || '(sem id)'
  if (ids.has(f.id)) erros.push(`${nome}: id repetido`)
  ids.add(f.id)
  for (const campo of ['id', 'titulo', 'ano', 'sinopse', 'video', 'capa', 'fonte', 'acervo', 'direitosEUA']) {
    if (!f[campo]) erros.push(`${nome}: falta o campo ${campo}`)
  }
  // Lei 9.610, art. 44: 70 anos a partir de 1º de janeiro do ano seguinte ao lançamento.
  if (typeof f.ano !== 'number' || f.ano + 71 > anoAtual) {
    erros.push(`${nome}: lançado em ${f.ano}, ainda protegido no Brasil em ${anoAtual}`)
  }
  for (const campo of ['video', 'capa', 'fonte']) {
    if (f[campo] && !String(f[campo]).startsWith('https://')) erros.push(`${nome}: ${campo} precisa ser https`)
  }
  if (/magnet:|\.torrent|\.m3u(8)?$/i.test(String(f.video))) erros.push(`${nome}: fonte de vídeo não permitida`)
}

for (const c of canais) {
  const nome = c.id || c.nome || '(sem id)'
  if (!c.fonte) erros.push(`${nome}: falta a fonte que mostra que a transmissão é oficial`)
  if (c.tipo === 'youtube' && !c.canalYoutube) erros.push(`${nome}: falta o canalYoutube`)
  if (c.tipo === 'link' && !String(c.url).startsWith('https://')) erros.push(`${nome}: url precisa ser https`)
  if (!['youtube', 'link'].includes(c.tipo)) erros.push(`${nome}: tipo ${c.tipo} não permitido`)
}

if (erros.length) {
  console.error('Catálogo com problemas:\n- ' + erros.join('\n- '))
  process.exit(1)
}
console.log(`Catálogo ok: ${filmes.length} filme(s) e ${canais.length} canal(is).`)
