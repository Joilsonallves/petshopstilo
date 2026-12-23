/* =========================================================
   PetShop Stilo — configurações centralizadas
   Altere os dados comerciais SOMENTE aqui.
   ⚠ Confirme tudo com a empresa antes de publicar.
   ========================================================= */
window.STILO = {
  nome: "PetShop Stilo",
  logotipo: "",               // caminho da logo oficial (vazio = patinha + nome)
  telefone: "(71) 98766-2193",
  whatsapp: "5571987662193",  // só números: 55 + DDD + número
  instagram: { url: "https://www.instagram.com/petshopstilos_/", usuario: "@petshopstilos_" },
  endereco: {
    rua: "Rua Escritor Édison Carneiro, 35",
    bairro: "Pernambués",
    cidade: "Salvador",
    uf: "BA"
  },
  // Deixe vazio até a empresa confirmar. Ex.: ["Segunda a sexta: 8h às 18h"]
  horarios: [],
  mapa: {
    incorporar: "https://www.google.com/maps?q=Rua+Escritor+%C3%89dison+Carneiro,+35,+Pernambu%C3%A9s,+Salvador+-+BA&output=embed",
    rota: "https://www.google.com/maps/dir/?api=1&destination=Rua+Escritor+%C3%89dison+Carneiro,+35,+Pernambu%C3%A9s,+Salvador+-+BA"
  },
  textos: {
    heroTitulo: "Bem-vindo ao PetShop Stilo!",
    heroTexto: "Mais do que um pet shop, um cantinho de amor para o seu melhor amigo, onde cada latido é recebido com carinho.",
    frase: "Seu pet vai amar — e você também!",
    // Texto do projeto antigo — sujeito à confirmação da empresa
    sobre: [
      "No PetShop Stilo, cuidar dos pets é mais que um trabalho — é uma paixão!",
      "Oferecemos serviços com carinho, segurança e aquele toque de estilo que seu pet merece.",
      "Nossa equipe é treinada, atenciosa e sempre pronta para receber seu melhor amigo com todo cuidado.",
      "Venha conhecer o PetShop Stilo. Seu pet vai amar — e você também!"
    ]
  },
  /* FOTOS PROVISÓRIAS (Unsplash, uso livre). Não são do PetShop Stilo.
     Troque por fotos reais, ex.: "assets/images/pets/hero.webp" */
  fotos: {
    hero:  "https://images.unsplash.com/photo-1594005374167-5fd900fb82c9?auto=format&fit=crop&crop=faces&w=900&h=900&q=75&fm=webp",
    sobre: "https://images.unsplash.com/photo-1606231106463-ed4596c15292?auto=format&fit=crop&crop=faces&w=900&h=1050&q=75&fm=webp",
    banho: "https://images.unsplash.com/photo-1597603413826-cd1c06b05222?auto=format&fit=crop&w=900&h=650&q=75&fm=webp",
    tosa:  "https://images.unsplash.com/photo-1678203778548-5fa399d8e7fb?auto=format&fit=crop&crop=faces&w=900&h=650&q=75&fm=webp"
  },
  // Para adicionar, remover ou editar categorias, mexa nesta lista.
  // icone: bed, bath, soup, volleyball, tag, shirt, bone, paw-print, heart
  produtos: [
    { nome: "Camas", icone: "bed", texto: "Um cantinho confortável para o descanso do seu amigo." },
    { nome: "Higiene", icone: "bath", texto: "Itens para os cuidados com a limpeza no dia a dia." },
    { nome: "Ração", icone: "soup", texto: "Consulte as opções de alimentação disponíveis na loja." },
    { nome: "Brinquedos", icone: "volleyball", texto: "Diversão para gastar energia e passar o tempo." },
    { nome: "Acessórios", icone: "tag", texto: "Complementos para os passeios e a rotina do pet." },
    { nome: "Roupinhas", icone: "shirt", texto: "Para deixar seu pet quentinho e cheio de estilo." }
  ],
  // Serviços confirmados pelo estabelecimento: banho e tosa.
  servicos: [
    { id: "banho", nome: "Banho", foto: "banho", botao: "Agendar banho",
      alt: "Cachorro molhado durante o banho",
      texto: "Cuidado e atenção na hora do banho, para seu pet ficar limpinho e cheiroso de carinho." },
    { id: "tosa", nome: "Tosa", foto: "tosa", botao: "Agendar tosa",
      alt: "Cachorro de pelo aparado usando bandana",
      texto: "Atenção ao visual do seu melhor amigo, para deixá-lo ainda mais charmoso." }
  ],
  // Só cuidados CONFIRMADOS. Ex.: { nome: "…", texto: "…" }
  outrosCuidados: [],
  // Somente fotos reais do PetShop Stilo. Ex.: { src: "assets/images/pets/1.webp", alt: "Thor após o banho" }
  galeria: [],
  // Somente avaliações reais e autorizadas. Ex.: { nome: "…", texto: "…", origem: "Google" }
  depoimentos: [],
  faq: [
    { p: "Como faço para agendar banho ou tosa?", r: "Preencha o formulário de agendamento e envie a mensagem pelo WhatsApp. O PetShop Stilo responde para confirmar a disponibilidade." },
    { p: "O envio do formulário já garante o horário?", r: "Não. É uma solicitação: o horário só vale depois da confirmação do estabelecimento." },
    { p: "Como consulto preços?", r: "Fale conosco pelo WhatsApp informando o pet e o que você procura." },
    { p: "Como sei se um produto está disponível?", r: "Clique em “Consultar disponibilidade” na categoria desejada e envie sua mensagem." },
    { p: "Onde fica o PetShop Stilo?", r: "Na Rua Escritor Édison Carneiro, 35, em Pernambués, Salvador/BA. Veja o mapa na seção Onde Estamos." }
  ],
  // Agência desenvolvedora (preencha url para o logo virar link)
  desenvolvedor: { nome: "Projetar", url: "", logo: "assets/images/brand/projetar.svg" }
};
