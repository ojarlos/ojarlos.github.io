// ===================================================================
//  DADOS INICIAIS DO SITE
//  Depois que o painel de admin estiver ligado ao Firebase, o que você
//  salvar lá substitui estes dados. Este arquivo vira só o ponto de partida.
//  Jogos, fila, zerados, mesas e recomendações abaixo são EXEMPLOS.
// ===================================================================

const DADOS = {
  nome: "oJarlos",
  bio: "Jogos, RPG de supers e conversa boa, ao vivo.",
  horario: "A definir",
  aoVivo: false,
  linkLive: "https://www.youtube.com/ojarlos",

  redes: [
    { nome: "YouTube", usuario: "@ojarlos", link: "https://www.youtube.com/ojarlos" },
    { nome: "Instagram", usuario: "@ojarlos", link: "https://www.instagram.com/ojarlos/" },
    { nome: "TikTok", usuario: "@ojarlos", link: "https://www.tiktok.com/@ojarlos" },
    { nome: "Discord", usuario: "Servidor da comunidade", link: "https://discord.gg/pG6Exa5JJB" },
    { nome: "MesaQuest", usuario: "", link: "https://mesaquest.com.br/usuario/o-jarlos-mp5wnypy" }
  ],

  jogandoAgora: [
    { titulo: "Hollow Knight: Silksong", plataforma: "PC", progresso: 45, nota: "Exemplo: troque pelo painel", capa: "" }
  ],

  fila: [
    { titulo: "Clair Obscur: Expedition 33", plataforma: "PC", motivo: "Exemplo: mais pedido no chat", capa: "" },
    { titulo: "Hades II", plataforma: "PC", motivo: "Exemplo", capa: "" },
    { titulo: "Split Fiction", plataforma: "PC", motivo: "Exemplo", capa: "" }
  ],

  zerados: [
    { titulo: "Elden Ring", ano: 2025, horas: 112, nota: 10, capa: "" },
    { titulo: "Hades", ano: 2025, horas: 38, nota: 10, capa: "" },
    { titulo: "Celeste", ano: 2024, horas: 14, nota: 9, capa: "" }
  ],

  // status: "Recrutando", "Em andamento" ou "Encerrada"
  mesas: [
    { nome: "Mesa de exemplo", sistema: "Sistema de supers", papel: "Mestre", status: "Recrutando", quando: "A definir",
      sessoes: 0, jogadores: 0, vagas: 4, resumo: "Exemplo de mesa. Edite ou apague pelo painel de admin.", link: "https://discord.gg/pG6Exa5JJB" }
  ],

  // categoria: "Animes", "Séries", "Livros" ou "Produtos"
  resident: [
    { titulo: "Resident Evil 2 Remake", ano: 2019, nota: "Exemplo: troque ou apague pelo painel.", lore: "", playlist: "", puzzlesLink: "", capa: "",
      puzzles: "Estátua do leão (saguão)\nExemplo: escreva aqui a solução pelo painel.\n\nCofre do escritório\nExemplo: escreva aqui a combinação." }
  ],
  fichas: [
    { heroi: "Herói de exemplo", sistema: "Sistema de supers", jogador: "Fulano", mesa: "Mesa de exemplo", nivel: 1, poderes: "Superforça, Voo",
      resumo: "Exemplo de ficha. Edite ou apague pelo painel de admin.", imagem: "" }
  ],
  ideias: [],
  cupons: [],
  recomendacoes: [
    { categoria: "Animes", titulo: "My Hero Academia", texto: "Exemplo: troque pelo painel de admin.", link: "" },
    { categoria: "Séries", titulo: "Invencível", texto: "Exemplo: troque pelo painel de admin.", link: "" }
  ]
};
