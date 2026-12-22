# Como conferir um filme ou um canal

## Filmes

Um filme só entra no `web/src/data/filmes.json` quando as três coisas abaixo estão conferidas.

1. **Brasil:** a Lei 9.610, art. 44, protege obras audiovisuais por 70 anos a partir de 1º de janeiro do ano seguinte ao lançamento. Em 2026, entram filmes lançados até 1955. O script `checar-catalogo` barra anos mais novos.
2. **Música e roteiro:** a trilha e o roteiro podem ter direitos próprios, que duram 70 anos depois da morte do autor (art. 41). Filme mudo sem trilha nova evita esse problema. Filme com música só entra se o compositor morreu antes de 1956 ou se a trilha tem licença livre.
3. **Fonte que comprove:** o vídeo precisa vir de um acervo que diga o que sabe sobre os direitos, e a ficha vai no campo `fonte`. Use o endereço do arquivo de vídeo do próprio acervo (`https`), nunca torrent, magnet ou lista m3u.

Cuidado com filmes que estão livres nos EUA por falta de renovação ou de aviso de copyright, mas não no Brasil. Exemplo: *A Noite dos Mortos-Vivos* (1968) é livre nos EUA e continua protegido no Brasil até 2038.

### Acervos bons para procurar

- Biblioteca do Congresso dos EUA, coleção de filmes de domínio público do National Film Registry e as coleções de filmes da Edison.
- Wikimedia Commons, categoria de vídeos de filmes em domínio público. Cada arquivo traz a licença.
- Internet Archive, conferindo item por item, porque qualquer pessoa pode enviar arquivos.

### Candidatos para conferir

Estes ainda não entraram porque a licença do arquivo e a trilha precisam ser conferidas na página de cada um:

- *Nosferatu* (1922), arquivos `Nosferatu_(1922).webm` e `Nosferatu_(1922,_English_titles_1947).webm` no Wikimedia Commons.
- *Pay Day* (1922), de Charlie Chaplin, no Wikimedia Commons. Conferir se a trilha é nova.
- Outros curtas da Edison na Biblioteca do Congresso, como *The magician* (1900) e *Ching Ling Foo outdone* (1900).

## Canais ao vivo

Um canal só entra no `web/src/data/canais.json` com:

- `tipo: "youtube"` e o id do canal oficial (`canalYoutube`), quando o próprio canal transmite ao vivo de graça no YouTube e deixa incorporar o vídeo; ou
- `tipo: "link"` e o endereço do site oficial, quando a transmissão gratuita é só no site do canal.

O campo `fonte` guarda a página oficial que mostra que a transmissão é gratuita. Canal pago, retransmissão de terceiros e lista IPTV nunca entram.
