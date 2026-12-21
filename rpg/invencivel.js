// ===================================================================
//  PACOTE INICIAL: UNIVERSO DE INVENCÍVEL
//  Resumos escritos para a campanha, cobrindo o começo da história.
//  O que é revelação grande fica como segredo "só o mestre".
//  No portal: Mundo > Importar universo de Invencível. Verbetes que já
//  existem (mesmo id ou mesmo nome) não são duplicados.
// ===================================================================
const PACOTE_INVENCIVEL = (() => {
  const E = (id, tipo, titulo, subtitulo, resumo, texto, extra = {}) => ({id, tipo, titulo, subtitulo, resumo, texto, tags: [], quando: "", ordem: null, pj: false, visivel: "todos", personagens: [], ...extra});
  const S = (id, entrada, titulo, texto, ordem = 0) => ({id, entrada, titulo, texto, visivel: "mestre", personagens: [], ordem});
  return {
    mundo: {
      nome: "Invencível",
      subtitulo: "A campanha de supers do oJarlos",
      intro: "Um mundo onde super-heróis são parte do dia a dia. O maior deles é [[Omni-Man]], vindo de um planeta distante, e a [[Agência de Defesa Global]] cuida para que tudo continue em ordem.\n\nMas nem todo herói é o que parece, e a Terra é muito menor do que imagina num universo cheio de impérios, guerreiros e outras dimensões.",
      capa: ""
    },
    entradas: [
      // ---------- personagens ----------
      E("inv-mark", "Personagem", "Invencível", "Mark Grayson", "Filho de Omni-Man, que ganha poderes aos 17 anos.",
        "Mark Grayson era um adolescente comum até os 17 anos, quando os poderes herdados do pai, [[Omni-Man]], finalmente apareceram. Adotou o nome Invencível e começou a combater o crime enquanto tentava dar conta da escola, da família e dos amigos, como [[William Clockwell]].\n\nTreinado pelo pai, logo passou a trabalhar com a [[Agência de Defesa Global]] e a cruzar o caminho de heróis como [[Atom Eve]] e o [[Teen Team]].\n\nPoderes: [[Fisiologia viltrumita]].", {tags: ["Herói", "Meio viltrumita"]}),
      E("inv-nolan", "Personagem", "Omni-Man", "Nolan Grayson", "O herói mais poderoso da Terra.",
        "Apareceu na Terra há cerca de vinte anos dizendo vir de [[Viltrum]], um planeta de seres avançados que queriam ajudar outros mundos. Desde então é o maior herói do planeta, membro dos [[Guardiões do Globo]] e admirado no mundo todo.\n\nÉ casado com [[Debbie Grayson]] e pai de [[Invencível|Mark]].\n\nPoderes: [[Fisiologia viltrumita]].", {tags: ["Herói", "Viltrumita"]}),
      E("inv-debbie", "Personagem", "Debbie Grayson", "Mãe de Mark", "Humana, esposa de Nolan e o pilar da família.",
        "Corretora de imóveis, casada com [[Omni-Man|Nolan]] e mãe de [[Invencível|Mark]]. Não tem poderes, mas convive há anos com a rotina de ter um super-herói em casa e mantém a família de pé entre uma missão e outra."),
      E("inv-cecil", "Personagem", "Cecil Stedman", "Diretor da Agência de Defesa Global", "O homem que protege a Terra dos bastidores.",
        "Comanda a [[Agência de Defesa Global]]. Pragmático e frio, faz o que for preciso para manter o planeta seguro, inclusive coisas que ninguém gostaria de saber. Se move pelo mundo com teletransporte e tem olhos em todo lugar.", {tags: ["Governo"]}),
      E("inv-eve", "Personagem", "Atom Eve", "Samantha Eve Wilkins", "Manipula a matéria no nível atômico.",
        "Consegue reorganizar a matéria e a energia ao seu redor: transforma objetos, cria campos de força, voa e dispara energia. Fez parte do [[Teen Team]], mas passou a questionar se socar vilões é o melhor jeito de ajudar as pessoas.\n\nÉ uma das amigas mais próximas de [[Invencível|Mark]].", {tags: ["Heroína"]}),
      E("inv-william", "Personagem", "William Clockwell", "Melhor amigo de Mark", "Humano, leal e sem filtro.",
        "Amigo de [[Invencível|Mark]] desde a escola. Não tem poderes, mas é um dos poucos com quem Mark pode ser só ele mesmo."),
      E("inv-amber", "Personagem", "Amber Bennett", "Colega e interesse amoroso de Mark", "Esperta e direta, percebe quando algo não fecha.",
        "Colega de [[Invencível|Mark]] que logo vira namorada dele. Não engole desculpa fácil, e as sumidas de Mark para salvar o mundo pesam na relação."),
      E("inv-robot", "Personagem", "Robot", "Líder do Teen Team", "Gênio estratégico num corpo robótico.",
        "Líder do [[Teen Team]] e depois dos [[Novos Guardiões do Globo]]. Calculista, eficiente e sempre três passos à frente. Pouca gente sabe quem ele é de verdade.", {tags: ["Herói"]}),
      E("inv-rex", "Personagem", "Rex Splode", "Teen Team", "Explode o que tocar.",
        "Carrega objetos com energia e os faz explodir. Arrogante e impulsivo, mas corajoso quando importa. Membro do [[Teen Team]] e dos [[Novos Guardiões do Globo]]."),
      E("inv-kate", "Personagem", "Dupli-Kate", "Kate Cha", "Cria cópias de si mesma.",
        "Consegue se multiplicar em várias versões de si mesma ao mesmo tempo. Membro do [[Teen Team]] e dos [[Novos Guardiões do Globo]]."),
      E("inv-monster", "Personagem", "Monster Girl", "Amanda", "Vira um monstro enorme, mas paga um preço.",
        "Se transforma num monstro de força imensa. Cada transformação, porém, a deixa um pouco mais jovem. Membro dos [[Novos Guardiões do Globo]]."),
      E("inv-immortal", "Personagem", "Immortal", "Guardião do Globo", "Vive há séculos e não morre fácil.",
        "Membro veterano dos [[Guardiões do Globo]]. Não envelhece e se recupera de ferimentos que matariam qualquer outro. Viu a história da humanidade passar."),
      E("inv-allen", "Personagem", "Allen, o Alienígena", "Avaliador da Coalizão dos Planetas", "Viaja testando os campeões de cada planeta.",
        "Um alienígena de um olho só que viaja pelo universo avaliando os defensores de cada mundo para a [[Coalizão dos Planetas]]. Bem-humorado e absurdamente resistente. Seu primeiro encontro com [[Invencível]] não sai como ele esperava.", {tags: ["Alienígena"]}),
      E("inv-battlebeast", "Personagem", "Battle Beast", "Guerreiro de Thraxa", "Vive para encontrar uma luta digna.",
        "Um guerreiro colossal que percorre o universo atrás de adversários à altura. Não se interessa por dinheiro ou poder, só pela luta.", {tags: ["Alienígena"]}),
      E("inv-angstrom", "Personagem", "Angstrom Levy", "Cientista multiversal", "Abre portais entre realidades.",
        "Cientista que, depois de um acidente, passou a conseguir abrir portais para outras realidades e acessar o conhecimento de suas outras versões. Culpa [[Invencível]] pelo que aconteceu com ele.", {tags: ["Vilão"]}),
      E("inv-mauler", "Personagem", "Irmãos Mauler", "Gênios do crime", "Dois gigantes azuis brilhantes que nunca concordam em nada.",
        "Dois irmãos azuis, super-fortes e geniais. Um deles é o original e o outro é um clone, e eles nunca chegam a um acordo sobre qual é qual.", {tags: ["Vilão"]}),
      E("inv-titan", "Personagem", "Titan", "Chefão do crime", "Pele de pedra e ambição de sobra.",
        "Um criminoso com corpo de pedra que quer subir na vida do único jeito que conhece. Nem sempre o vilão que parece.", {tags: ["Vilão"]}),
      E("inv-thragg", "Personagem", "Thragg", "Grande Regente de Viltrum", "O viltrumita mais forte que existe.",
        "Líder supremo do [[Império Viltrumita]]. Criado desde o nascimento para ser o mais forte entre os mais fortes.", {visivel: "mestre", tags: ["Vilão", "Viltrumita"]}),

      // ---------- organizações ----------
      E("inv-gda", "Organização", "Agência de Defesa Global", "GDA", "O braço do governo que cuida dos super-humanos.",
        "Agência dirigida por [[Cecil Stedman]] que monitora ameaças, coordena heróis e cuida do que o público não pode saber. Tem tecnologia de ponta, cientistas, agentes e uma lista de recursos para qualquer emergência."),
      E("inv-guardioes", "Organização", "Guardiões do Globo", "A maior equipe de heróis da Terra", "Os heróis mais respeitados do planeta, ao lado de Omni-Man.",
        "A equipe principal de heróis da Terra, que muitas vezes trabalha ao lado de [[Omni-Man]]. Na formação original estavam Darkwing, War Woman, Red Rush, Aquarus, Martian Man, Green Ghost e [[Immortal]].", {visivel: "publico"}),
      E("inv-teenteam", "Organização", "Teen Team", "Equipe de jovens heróis", "Os heróis adolescentes mais conhecidos do país.",
        "Equipe liderada por [[Robot]], com [[Rex Splode]], [[Dupli-Kate]] e, por um tempo, [[Atom Eve]]. Treinam juntos, brigam muito e salvam o dia mesmo assim."),
      E("inv-novosguardioes", "Organização", "Novos Guardiões do Globo", "A nova geração", "Formada pela GDA para ocupar o lugar dos Guardiões.",
        "Montada pela [[Agência de Defesa Global]] depois do [[O massacre dos Guardiões|massacre dos Guardiões]], sob a liderança de [[Robot]]. Reúne [[Rex Splode]], [[Dupli-Kate]], [[Monster Girl]] e outros heróis."),
      E("inv-imperio", "Organização", "Império Viltrumita", "O povo de Omni-Man", "Uma raça de guerreiros espalhada pelo universo.",
        "Os viltrumitas são poucos, mas cada um tem força para dominar um planeta inteiro. Liderados por [[Thragg]].", {visivel: "mestre"}),
      E("inv-coalizao", "Organização", "Coalizão dos Planetas", "Aliança interplanetária", "Mundos unidos para se proteger.",
        "Uma aliança de planetas que se ajudam contra ameaças grandes demais para um mundo só. [[Allen, o Alienígena]] trabalha para ela.", {visivel: "mestre"}),

      // ---------- lugares ----------
      E("inv-terra", "Lugar", "Terra", "Nosso planeta", "Onde super-heróis são parte do noticiário.",
        "Um planeta acostumado com supers, vilões e invasões. Para o resto do universo, porém, é um mundo pequeno e atrasado.", {visivel: "publico"}),
      E("inv-viltrum", "Lugar", "Viltrum", "Planeta natal de Omni-Man", "O mundo de onde Nolan diz ter vindo.",
        "Segundo [[Omni-Man]], um planeta de seres avançados e pacíficos que enviam emissários para ajudar outros mundos a se desenvolver."),
      E("inv-flaxan", "Lugar", "Dimensão Flaxan", "Outra dimensão", "Lá o tempo corre muito mais rápido.",
        "Dimensão de onde vêm os Flaxans. O tempo passa lá muito mais depressa do que na Terra: minutos aqui podem ser anos do outro lado."),
      E("inv-gdahq", "Lugar", "Base da GDA", "Local secreto", "O centro de operações da Agência.",
        "Escondida do público, é de onde [[Cecil Stedman]] acompanha o planeta inteiro em tempo real e guarda o que a [[Agência de Defesa Global]] não quer que ninguém veja."),

      // ---------- poderes ----------
      E("inv-fisiologia", "Poder ou tecnologia", "Fisiologia viltrumita", "Os poderes de Nolan e Mark", "Força, voo, velocidade e resistência fora do comum.",
        "Força e resistência imensas, voo em velocidades altíssimas, sentidos aguçados, cura acelerada e envelhecimento muito lento. Um viltrumita bem treinado enfrenta sozinho exércitos inteiros."),

      // ---------- linha do tempo ----------
      E("inv-ev-chegada", "Evento", "A chegada de Omni-Man", "O começo de tudo", "Nolan aparece na Terra e vira o maior herói do planeta.",
        "[[Omni-Man]] chega à Terra, se apresenta como um emissário de [[Viltrum]] e logo vira o maior defensor do planeta. Pouco depois, conhece [[Debbie Grayson]].", {quando: "Há cerca de 20 anos", ordem: -20, visivel: "publico"}),
      E("inv-ev-poderes", "Evento", "Mark ganha poderes", "Invencível nasce", "Aos 17 anos, os poderes de Mark finalmente aparecem.",
        "Depois de anos esperando, [[Invencível|Mark]] descobre os poderes num dia comum de trabalho. O pai começa a treiná-lo.", {quando: "Mark com 17 anos", ordem: 0}),
      E("inv-ev-flaxan", "Evento", "A invasão Flaxan", "Primeira missão grande", "Invasores de outra dimensão atacam a cidade.",
        "Os Flaxans abrem um portal a partir da [[Dimensão Flaxan]] e invadem a Terra. [[Omni-Man]] lida com eles com uma facilidade assustadora.", {quando: "Primeiros dias de Invencível", ordem: 1, visivel: "publico"}),
      E("inv-ev-massacre", "Evento", "O massacre dos Guardiões", "O dia em que os heróis caíram", "Os Guardiões do Globo são mortos em sua própria base.",
        "Todos os [[Guardiões do Globo]] são encontrados mortos na sede da equipe. [[Omni-Man]] é achado gravemente ferido no local. A [[Agência de Defesa Global]] abre uma investigação.", {quando: "Primeiras semanas", ordem: 2, visivel: "publico"}),
      E("inv-ev-novos", "Evento", "Os Novos Guardiões", "Uma nova equipe", "A GDA monta uma equipe para ocupar o lugar dos Guardiões.",
        "Sem os [[Guardiões do Globo]], a [[Agência de Defesa Global]] reúne jovens heróis e forma os [[Novos Guardiões do Globo]].", {quando: "Logo depois do massacre", ordem: 3}),
      E("inv-ev-confronto", "Evento", "Pai contra filho", "A verdade vem à tona", "Omni-Man revela quem é e enfrenta Mark.",
        "[[Omni-Man]] conta a [[Invencível|Mark]] a verdade sobre [[Viltrum]] e sobre a missão dele na Terra. Mark se recusa a seguir o pai, e os dois lutam. No fim, Nolan deixa o planeta.", {quando: "Fim do primeiro arco", ordem: 4, visivel: "mestre"})
    ],
    segredos: [
      S("inv-s-nolan-missao", "inv-nolan", "A verdadeira missão", "Nolan é um soldado do [[Império Viltrumita]]. Veio para enfraquecer as defesas da Terra e prepará-la para ser anexada ao Império.", 1),
      S("inv-s-nolan-massacre", "inv-nolan", "Quem matou os Guardiões", "Foi o próprio [[Omni-Man]] que matou os [[Guardiões do Globo]]. Os ferimentos dele fizeram parecer que ele também foi vítima.", 2),
      S("inv-s-viltrum", "inv-viltrum", "O que Viltrum é de verdade", "Os viltrumitas não são pacifistas. São uma raça guerreira que conquista planetas, e o próprio Viltrum já não existe mais: os sobreviventes vivem espalhados, servindo ao [[Império Viltrumita]].", 1),
      S("inv-s-mark", "inv-mark", "O que o Império espera de Mark", "Como filho de Nolan, Mark é meio viltrumita. O Império espera que ele siga o mesmo caminho do pai.", 1),
      S("inv-s-robot", "inv-robot", "Quem controla o Robot", "O corpo robótico é controlado à distância por Rudy, um jovem gênio com um corpo frágil. Ele tem planos próprios para o futuro do planeta.", 1),
      S("inv-s-cecil", "inv-cecil", "Planos de contingência", "Cecil mantém planos para conter qualquer herói que saia do controle, inclusive [[Omni-Man]].", 1),
      S("inv-s-immortal", "inv-immortal", "Não morreu de vez", "Depois do massacre, a [[Agência de Defesa Global]] consegue trazer o Immortal de volta.", 1),
      S("inv-s-allen", "inv-allen", "A guerra da Coalizão", "A [[Coalizão dos Planetas]] está em guerra contra o [[Império Viltrumita]] e procura aliados capazes de enfrentá-lo.", 1)
    ]
  };
})();
