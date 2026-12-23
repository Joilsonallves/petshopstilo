# PetShop Stilo — site institucional

HTML, CSS e JavaScript puro. Desenvolvido pela **Projetar**.

## Publicar na Netlify
1. *Add new site → Import an existing project* e escolha este repositório.
2. Não preencha nada: o `netlify.toml` já define o comando e a pasta.
3. Com domínio próprio, faça um novo deploy para atualizar canonical e sitemap.

## Testar localmente
`python3 -m http.server 8000` e abra `http://localhost:8000`.

## Editar
Dados comerciais, produtos, serviços, horários, galeria, depoimentos e FAQ ficam em `assets/js/config.js`.
Os textos fixos das seções e o SEO (título, descrição) estão em `index.html`. O HTML também traz
uma cópia de reserva do endereço, telefone e Instagram para buscadores: ao mudar esses dados,
atualize também o `index.html`.

## Confirmar com a empresa antes de publicar
- [ ] Endereço (vem de cadastro público) e posição no mapa
- [ ] Telefone/WhatsApp (71) 98766-2193
- [ ] Texto "Sobre nós" (inclusive "equipe treinada") e os três diferenciais
- [ ] Categorias de produtos realmente vendidas
- [ ] Espécies e portes atendidos no banho e tosa
- [ ] Horários de funcionamento (hoje ocultos)

## Pendências
- **Fotos:** as atuais são provisórias, do Unsplash (Madeline Bowen, Leohoho, Benjamin Lehman, Karsten Winegeart).
  Não são do PetShop Stilo. Confira o enquadramento e troque por fotos reais (WebP) assim que possível.
- **Galeria:** adicione fotos reais em `galeria`.
- **Depoimentos:** a seção e o item do menu aparecem só quando houver avaliações reais em `depoimentos`.
- **Logo:** informe o caminho em `logotipo` se a loja tiver uma.
- **Link da Projetar:** preencha `desenvolvedor.url`.
