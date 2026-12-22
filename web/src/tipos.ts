export type Filme = {
  id: string
  titulo: string
  tituloOriginal: string
  ano: number
  direcao: string
  pais: string
  duracaoMin?: number
  mudo: boolean
  aviso?: string
  sinopse: string
  video: string
  capa: string
  fonte: string
  acervo: string
  direitosEUA: string
}

// "youtube": transmissão oficial do próprio canal, com incorporação liberada.
// "link": o canal só pode ser assistido no site dele, então o app abre o site.
export type Canal = {
  id: string
  nome: string
  tipo: 'youtube' | 'link'
  canalYoutube?: string
  url?: string
  descricao: string
  fonte: string
}
