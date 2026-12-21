// ===================================================================
//  PACOTE: INVENCÍVEL BRASIL (cenário de fã do Jarlos, material não oficial)
//  Só o conteúdo aprovado do cenário. O que o mundo sabe fica para
//  "Público" ou "Todos os jogadores"; os segredos do mestre entram como
//  "Só o mestre", para liberar quando chegar a hora.
//  No portal: Mundo > Importar Invencível Brasil. Nada que já existe é
//  duplicado (mesmo id ou mesmo nome).
// ===================================================================
const PACOTE_BRASIL = (() => {
  const E = (id, tipo, titulo, subtitulo, resumo, texto, extra = {}) => ({id, tipo, titulo, subtitulo, resumo, texto, tags: ["Brasil"], quando: "", ordem: null, pj: false, visivel: "todos", personagens: [], arte: "", ...extra, ...(extra.tags ? {tags: ["Brasil", ...extra.tags]} : {})});
  const S = (id, entrada, titulo, texto, ordem = 0) => ({id, entrada, titulo, texto, visivel: "mestre", personagens: [], ordem});
  const M = {visivel: "mestre"}, P = {visivel: "publico"};
  // posição no mapa do Brasil a partir de longitude e latitude
  const B = (lon, lat) => ({m: "brasil", x: +((lon + 74.5) / 40.5 * 100).toFixed(1), y: +((5.5 - lat) / 39.5 * 100).toFixed(1)});
  return {
    mundo: {
      nome: "Invencível Brasil",
      intro: "O cenário começa poucas semanas depois do fim da 4ª temporada. [[Viltrum]] foi destruído. Os [[Guardiões Globais]] estão desfalcados, porque [[Robô]] e [[Garota Monstro]] ficaram presos na [[Dimensão Flaxan|dimensão flaxana]]. A [[Agência de Defesa Global|ADG]] está sobrecarregada.\n\nO [[Brasil]] assistiu a tudo pela TV. Não foi atacado na [[A Guerra Invencível|Guerra Invencível]] e não perdeu nenhuma cidade, mas também não ganhou proteção. Hoje o país tem uma agência civil sem verba, o [[DEX]]; uma lei que criminaliza todo super sem registro, o [[Estatuto do Extraordinário]]; uma única equipe de heróis para o país inteiro, os [[Sentinelas]]; e um governo que não confia em ninguém de fora.\n\nOs personagens são pessoas comuns que ganham poderes por acidente. A primeira pergunta que o Estado faz a eles é: \"vocês vão se registrar?\""
    },
    entradas: [
      // =============== O PAÍS ===============
      E("br-brasil", "Lugar", "Brasil", "8,5 milhões de km² e poucos heróis", "Um país dividido sobre os supers, que quer força própria e ainda não tem.",
        "**Opinião pública:** dividida. Cada salvamento ou desastre vira guerra de narrativas. Um herói pode ser celebrado de manhã e investigado à tarde.\n\n**Relação com a ADG:** soberania desconfiada. A [[Agência de Defesa Global|ADG]] precisa de autorização para operar no Brasil, e operações sem convite viram crise diplomática. O Brasil quer ter força própria, mas ainda não tem.\n\n**Heróis privados:** contratar supers é proibido, mas acontece. Milionários, igrejas e milícias mantêm supers fora do registro.\n\n**Cobertura:** só federal. Uma equipe nacional, os [[Sentinelas]], cobre 8,5 milhões de km² e chega atrasada a quase tudo.",
        {...P, tags: ["País"], local: "inv-terra", mapa: {m: "terra", x: 35.6, y: 65.8}, arte: "Mapa do Brasil visto do alto à noite, luzes das cidades acesas, um único rastro de herói cruzando o céu."}),
      E("br-brasilia", "Lugar", "Brasília", "Sede do DEX, no Eixo Monumental", "Onde ficam o DEX e a base dos Sentinelas.",
        "A sede do [[DEX]] é um prédio de concreto no Eixo Monumental. É também a base dos [[Sentinelas]].",
        {...P, local: "br-brasil", mapa: B(-47.9, -15.8), arte: "Prédio de concreto modernista no Eixo Monumental de Brasília ao entardecer, céu enorme e alaranjado."}),
      E("br-rio", "Lugar", "Rio de Janeiro", "Onde a Ordem atacou", "O único golpe direto da Ordem no país.",
        "Antes da série, [[A Ordem]] atacou o Rio de Janeiro. Foi o único golpe direto no país. Foi naquela noite que o [[Guardião]] ganhou poderes.",
        {...P, local: "br-brasil", mapa: B(-43.2, -22.9), arte: "Rio de Janeiro à noite com fumaça subindo de prédios, bombeiros e luzes de emergência na orla."}),
      E("br-abismo", "Lugar", "Complexo Abismo", "Prisão de supers do DEX", "Uma mina desativada em Minas Gerais, a centenas de metros de profundidade.",
        "A prisão de supers do [[DEX]], administrada pela divisão de Contenção. Fica numa mina desativada de Minas Gerais, a centenas de metros de profundidade.",
        {local: "br-brasil", mapa: B(-44.6, -18.6), arte: "Corredor de prisão escavado na rocha de uma mina, celas com portas de aço grossas e luzes frias."}),
      E("br-itabira", "Lugar", "Itabira", "Minas Gerais", "Cidade mineira onde o Minério virou rocha e ferro.",
        "Cidade mineira de onde vem o [[Minério]], fundido ao minério num acidente ligado aos [[Magmanitas|magmanitas]].",
        {local: "br-brasil", mapa: B(-43.2, -19.6), arte: "Cava de mina de ferro gigantesca em Minas Gerais, terra vermelha e máquinas paradas."}),
      E("br-pantanal", "Lugar", "Pantanal", "Esconderijo da Célula Jacaré", "Onde a facção sul-americana da Liga Lagarto se esconde.",
        "É no Pantanal que se esconde a [[Célula Jacaré]], comandada pela [[Sucuri]].",
        {local: "br-brasil", mapa: B(-56.6, -18.2), arte: "Pantanal alagado ao pôr do sol, fumaça de queimada no horizonte e jacarés na água."}),
      E("br-laje", "Lugar", "Laje de Santos", "Litoral de São Paulo", "Perto daqui, os atlantes protegem um berçário de Ipupiaras.",
        "Perto da Laje de Santos, a [[Capitã Ondina]] protege um berçário de [[Ipupiara|Ipupiaras]].",
        {local: "br-brasil", mapa: B(-46.2, -24.3), arte: "Ilha rochosa em mar aberto, água escura e uma sombra enorme cor de cobre nadando abaixo."}),
      E("br-xingu", "Lugar", "Xingu", "Terra do Vigia", "De onde vem o Vigia.",
        "Do Xingu vem o [[Vigia]], que sente supers a quilômetros.",
        {local: "br-brasil", mapa: B(-53.2, -11.6), arte: "Rio largo entre a floresta e o cerrado ao amanhecer, névoa sobre a água."}),
      E("br-amazonas", "Lugar", "Amazonas", "Terra da Uiara", "Onde a Uiara foi tocada pelo Encante.",
        "Uma ribeirinha do Amazonas quase se afogou e foi tocada pelo [[Encante]]. Hoje ela é a [[Uiara]].",
        {local: "br-brasil", mapa: B(-62.5, -3.6), arte: "Rio amazônico ao luar, casa de palafita e reflexos estranhos na água escura."}),

      // =============== ORGANIZAÇÕES ===============
      E("br-dex", "Organização", "DEX", "Departamento de Eventos Extraordinários", "A agência federal civil que registra e controla os supers.",
        "É a agência federal civil, ligada ao Ministério da Justiça, que registra e controla os supers. Funciona como uma [[Agência de Defesa Global|ADG]] brasileira, com pouca verba e muita pressão política. A sede é um prédio de concreto no Eixo Monumental, em [[Brasília]]. O diretor é [[Otávio Prado]].\n\n**Divisões:**\n\n**Registro:** licenças e testes de poder.\n\n**Resposta:** comanda os [[Sentinelas]] e os reforços regionais.\n\n**Inteligência:** vigia vilões, vigilantes e a ADG.\n\n**Contenção:** administra a prisão de supers, o [[Complexo Abismo]].",
        {...P, local: "br-brasilia", arte: "Distintivo de agente federal sobre uma mesa de concreto, ao fundo uma sala de controle com telões e mapa do Brasil."}),
      E("br-estatuto", "Outro", "Estatuto do Extraordinário", "A lei de registro", "Todo super precisa se registrar. Quem age sem registro comete crime.",
        "É a lei aprovada depois de Chicago. Todo super precisa se registrar no [[DEX]], e quem age sem registro comete crime, mesmo que salve vidas. Por isso há duas populações de supers:\n\n**Registrados:** trabalham para o Estado. Quem se registra vira reforço regional do DEX: mal treinado, mal pago e à sombra dos [[Sentinelas]].\n\n**Vigilantes:** são caçados pela polícia.",
        {...P, tags: ["Lei"], local: "br-brasilia"}),
      E("br-cruzeiro", "Organização", "Projeto Cruzeiro", "Extinto", "O programa brasileiro de supers antes do DEX.",
        "Foi o programa brasileiro de supers antes do [[DEX]]. Com o [[Estatuto do Extraordinário]], foi extinto e absorvido pelo departamento.",
        {...P, local: "br-brasilia"}),
      E("br-sentinelas", "Organização", "Sentinelas", "A única equipe de heróis do DEX", "Uma equipe para o país inteiro, com base em Brasília.",
        "A única equipe de heróis do [[DEX]] para o país inteiro, com base em [[Brasília]]. Um veterano do [[Projeto Cruzeiro]] lidera novatos-estrela vindos do registro.\n\n**Membros:** [[Guardião]] (líder), [[Uiara]], [[Brasa]], [[Minério]] e [[Vigia]].",
        {...P, local: "br-brasilia", arte: "Cinco heróis brasileiros posando na frente de um prédio de concreto em Brasília: um homem forte de uniforme, uma mulher com água girando ao redor, uma jovem em chamas, um homem de rocha e ferro, e um indígena de olhar atento."}),
      E("br-capasltda", "Organização", "Capas Ltda.", "Proteção por assinatura", "A filial clandestina da Capas S.A., disfarçada de aplicativo.",
        "É a filial clandestina da [[Capas S.A.]] no Brasil. Ela se disfarça de aplicativo de proteção por assinatura: quem paga o plano recebe socorro primeiro, e quem não paga espera os [[Sentinelas]]. A empresa é controlada por um conselho anônimo de investidores.\n\nTrabalha para ela o [[Desertor]].",
        {tags: ["Ilegal"], arte: "Tela de celular com um aplicativo de planos de proteção de heróis, botão \"Assinar\" brilhando, cidade à noite ao fundo."}),
      E("br-rede", "Organização", "Rede do Olho Vermelho", "Crime organizado com poderes", "O braço sul-americano da antiga Ordem.",
        "O braço sul-americano da antiga [[A Ordem|Ordem]] virou crime organizado com poderes. Aliada a facções do crime comum, a Rede recruta supers rejeitados pelo registro e os vende como armas. É comandada pelo [[Olho Vermelho]]; uma das agentes é [[Maresia]].",
        {tags: ["Vilões"]}),
      E("br-jacare", "Organização", "Célula Jacaré", "Liga Lagarto na América do Sul", "A facção sul-americana da Liga Lagarto.",
        "A facção sul-americana da [[Liga Lagarto]], escondida no [[Pantanal]]. A líder é a [[Sucuri]].",
        {tags: ["Vilões"], local: "br-pantanal"}),
      E("br-cacadores", "Organização", "Caçadores de vigilantes", "O DEX nega que existam", "Policiais com tecnologia de anulação que caçam supers sem registro.",
        "Policiais com tecnologia de anulação que caçam supers sem registro e passam dos limites da lei. O [[DEX]] nega que existam.",
        {tags: ["Ameaça"]}),
      E("br-atlantes", "Organização", "Atlantes", "O povo do mar", "Atlântida fica no Atlântico. No litoral brasileiro, a voz dela é a Capitã Ondina.",
        "Atlântida fica no Atlântico. No litoral brasileiro, a voz dos atlantes é a [[Capitã Ondina]]. Sob a proteção deles sobreviveram as [[Ipupiara|Ipupiaras]].",
        {local: "br-laje"}),
      // termos do cânone usados no cenário
      E("br-ordem", "Organização", "A Ordem", "Organização criminosa mundial de Set", "Agia no mundo todo antes da série.",
        "Organização criminosa mundial de Set, que age no mundo todo antes da série. O [[Olho Vermelho]] comandava a América do Sul. Atacou o [[Rio de Janeiro]], o único golpe direto no Brasil. O braço sul-americano virou a [[Rede do Olho Vermelho]].",
        {...P, tags: ["Vilões", "Cânone"]}),
      E("br-capassa", "Organização", "Capas S.A.", "Heróis corporativos", "Empresa americana de heróis corporativos.",
        "Empresa americana de heróis corporativos. No Brasil, tem uma filial clandestina: a [[Capas Ltda.]]",
        {...P, tags: ["Cânone"]}),
      E("br-magmanitas", "Raça", "Magmanitas", "Criaturas subterrâneas", "Criaturas subterrâneas que comem minério de ferro.",
        "Criaturas subterrâneas que comem minério de ferro. Um acidente ligado a elas transformou o [[Minério]], em [[Itabira]].",
        {tags: ["Cânone"], local: "br-itabira", arte: "Criaturas de rocha incandescente rastejando por um túnel de mina, olhos brilhando como brasa."}),

      // =============== SENTINELAS ===============
      E("br-guardiao", "Personagem", "Guardião", "Líder dos Sentinelas", "Ex-bombeiro do Rio e rosto público do DEX.",
        "Ex-bombeiro do Rio que ganhou poderes na noite do ataque da [[A Ordem|Ordem]] ao [[Rio de Janeiro]]. Lidera os [[Sentinelas]] e é o rosto público do [[DEX]].\n\n**Poderes:** força, resistência, voo curto.\n\n**Custo pessoal:** não salvou a própria família naquela noite.",
        {...P, tags: ["Herói", "Sentinelas"], local: "br-brasilia", arte: "Homem de uns 45 anos, ombros largos, cicatrizes de queimadura nos braços, uniforme azul e amarelo de herói com detalhes de bombeiro, pairando baixo sobre uma cidade em chamas, olhar cansado."}),
      E("br-uiara", "Personagem", "Uiara", "Herdeira do Encante", "Ribeirinha do Amazonas tocada pelo Encante.",
        "Ribeirinha do [[Amazonas]], herdeira do [[Encante]]. Foi tocada por ele quando quase se afogou. Faz parte dos [[Sentinelas]].\n\n**Poderes:** controle da água, voz que hipnotiza.\n\n**Custo pessoal:** o Encante quer de volta o que emprestou.",
        {...P, tags: ["Heroína", "Sentinelas", "Encante"], local: "br-brasilia", arte: "Jovem ribeirinha de cabelo preto longo e molhado, olhos verdes brilhando, água girando ao redor dos braços, rio escuro ao fundo."}),
      E("br-brasa", "Personagem", "Brasa", "Ex-cobaia do Projeto Cruzeiro", "Calor e fogo que vêm de dentro.",
        "Ex-cobaia do [[Projeto Cruzeiro]]. Faz parte dos [[Sentinelas]].\n\n**Poderes:** calor e fogo internos.\n\n**Custo pessoal:** o corpo queima por dentro sem parar.",
        {...P, tags: ["Heroína", "Sentinelas"], local: "br-brasilia", arte: "Jovem de cabelo raspado, rachaduras de luz laranja na pele, vapor saindo dos ombros, uniforme térmico preto."}),
      E("br-minerio", "Personagem", "Minério", "Corpo de rocha e ferro", "Mineiro de Itabira fundido ao minério.",
        "Mineiro de [[Itabira]], fundido ao minério num acidente ligado aos [[Magmanitas|magmanitas]]. Faz parte dos [[Sentinelas]].\n\n**Poderes:** corpo de rocha e ferro, força.\n\n**Custo pessoal:** não sente mais toque nem calor.",
        {...P, tags: ["Herói", "Sentinelas"], local: "br-brasilia", arte: "Homem enorme de corpo de rocha avermelhada com veios de ferro, capacete de mineiro rachado na mão, olhar triste."}),
      E("br-vigia", "Personagem", "Vigia", "Sente supers a quilômetros", "Indígena do Xingu que rastreia poderes.",
        "Indígena do [[Xingu]] que sente supers a quilômetros. Faz parte dos [[Sentinelas]].\n\n**Poderes:** percepção de poderes, rastreio.\n\n**Custo pessoal:** o DEX o trata como ferramenta, não como herói.",
        {...P, tags: ["Herói", "Sentinelas"], local: "br-brasilia", arte: "Homem indígena jovem de olhos fechados e concentrado, pintura no rosto, ondas de luz azul ao redor da cabeça, sala de controle ao fundo."}),

      // =============== DEX E OUTROS ===============
      E("br-otavio", "Personagem", "Otávio Prado", "Diretor do DEX", "Calmo, educado e preciso.",
        "Diretor do [[DEX]]. Calmo, educado e preciso; fala de pessoas como quem fala de dados.",
        {...P, tags: ["PNJ", "DEX"], local: "br-brasilia", arte: "Homem de uns 60 anos, terno cinza impecável, óculos finos, sentado atrás de uma mesa de concreto, expressão neutra."}),
      E("br-celia", "Personagem", "Célia Duarte", "Agente de campo do DEX", "Veterana, sem poderes, dura, cansada e justa.",
        "Agente de campo veterana do [[DEX]], 50 anos, sem poderes. Já enterrou colegas demais. Dura, cansada e justa. É o contato da equipe dos jogadores.",
        {...P, tags: ["PNJ", "DEX"], local: "br-brasilia", arte: "Mulher de 50 anos, cabelo grisalho preso, jaqueta de agente federal, olheiras fundas, olhar firme."}),
      E("br-desertor", "Personagem", "Desertor", "Ex-Sentinela", "Demitido depois de um salvamento que deu errado.",
        "Ex-Sentinela demitido depois de um salvamento que deu errado. Trabalha para a [[Capas Ltda.]] para pagar a pensão da família de uma vítima.",
        {tags: ["Capas Ltda."], arte: "Herói de meia-idade com uniforme velho dos Sentinelas sem o emblema, logotipo de empresa colado no peito, expressão de culpa."}),
      E("br-olho", "Personagem", "Olho Vermelho", "Ex-comandante da Ordem na América do Sul", "O grande vilão de fundo, foragido no Brasil.",
        "Ex-comandante da [[A Ordem|Ordem]] na América do Sul e responsável pelo ataque ao [[Rio de Janeiro]]. Está foragido no Brasil, reconstruindo a [[Rede do Olho Vermelho|Rede]].",
        {tags: ["Vilão", "Cânone"], arte: "Silhueta de homem de sobretudo nas sombras, um olho vermelho brilhando, cidade molhada de chuva ao fundo."}),
      E("br-maresia", "Personagem", "Maresia", "Agente da Rede do Olho Vermelho", "Vira névoa salgada. Fria, educada, covarde e sempre com plano de fuga.",
        "Agente da [[Rede do Olho Vermelho]]. Ex-mergulhadora de plataforma de petróleo, transformada num acidente na Bacia de Santos; vira névoa salgada. Fria, educada, covarde, e sempre tem um plano de fuga.",
        {tags: ["Vilã"], arte: "Mulher de traje de mergulho escuro se desfazendo em névoa branca salgada, plataforma de petróleo ao fundo, sorriso frio."}),
      E("br-sucuri", "Personagem", "Sucuri", "Líder da Célula Jacaré", "Bióloga que decidiu que os humanos são a praga.",
        "Líder da [[Célula Jacaré]]. Bióloga que queria salvar o [[Pantanal]] das queimadas e decidiu que os humanos são a praga.",
        {tags: ["Vilã"], local: "br-pantanal", arte: "Mulher-réptil de escamas verdes e amarelas, olhos de cobra, de pé na água do Pantanal com fumaça de queimada atrás."}),
      E("br-corposeco", "Personagem", "Corpo-Seco", "A lenda", "Seco, frio e impossível de matar.",
        "Dizem que é um morto que a terra recusou. Voltou seco, frio e impossível de matar, e mata quem tenta desenterrar o passado do [[Projeto Cruzeiro]]. A lenda diz que ele só descansa quando alguém que ele feriu o perdoa.",
        {tags: ["Ameaça", "Lenda"], arte: "Figura humana ressecada e cinzenta, pele colada aos ossos, roupas em farrapos, de pé num porão escuro cheio de arquivos."}),
      E("br-ondina", "Personagem", "Capitã Ondina", "Guarda atlante", "Não odeia os humanos, só não confia neles.",
        "Capitã da guarda dos [[Atlantes|atlantes]], que protege um berçário de [[Ipupiara|Ipupiaras]] perto da [[Laje de Santos]]. Não odeia os humanos, só não confia neles, e cobra caro por cada ofensa ao mar.",
        {tags: ["Aliada"], local: "br-laje", arte: "Guerreira atlante de pele azulada e cabelo branco preso, armadura de conchas, lança de coral, no fundo do mar."}),
      E("br-ipupiara", "Raça", "Ipupiara", "O monstro de São Vicente", "Monstro marinho cor de cobre que sobreviveu sob a proteção dos atlantes.",
        "Monstro marinho cor de cobre da lenda de São Vicente, que os colonos disseram ter matado em 1564. A espécie sobreviveu sob a proteção dos [[Atlantes|atlantes]].",
        {tags: ["Criatura"], local: "br-laje", arte: "Criatura marinha enorme cor de cobre, meio peixe meio fera, nadando ao lado de um pequeno filhote no fundo do mar."}),

      // =============== O ENCANTE ===============
      E("br-encante", "Lugar", "Encante", "O mundo do folclore brasileiro", "O mundo dos seres do folclore, que toca o nosso.",
        "O Encante é o mundo dos seres do folclore brasileiro, e ele toca o nosso.\n\n**Os seres antigos** existem de verdade (Curupira, Iara, Boitatá e outros). Têm vontade própria e regras que nenhum humano entende por inteiro.\n\n**Os herdeiros:** às vezes, um ser antigo empresta poder a um humano, quase sempre quando essa pessoa ia morrer. Quem recebe vira herdeiro daquele ser: ganha parte da força dele e uma dívida. A [[Uiara]] é uma herdeira.\n\n**Um mundo dividido:** alguns seres protegem os humanos; outros querem a terra de volta.",
        {tags: ["Folclore"], arte: "Floresta brasileira noturna onde espíritos do folclore surgem entre as árvores: uma serpente de fogo, um menino de pés virados e uma mulher na água."}),
      E("br-encanto", "Poder ou tecnologia", "Encanto", "Fonte de poder do cenário", "O poder emprestado por um ser do Encante.",
        "Fonte de poder criada para o cenário, dos herdeiros do [[Encante]]. Quem a recebe ganha parte da força de um ser antigo e uma dívida com ele.",
        {tags: ["Folclore", "Fonte de poder"]}),

      // =============== LINHA DO TEMPO ===============
      E("br-ev-rio", "Evento", "A Ordem ataca o Rio", "O único golpe direto no país", "A Ordem ataca o Rio de Janeiro.",
        "[[A Ordem]] ataca o [[Rio de Janeiro]]. Foi o único golpe direto no Brasil. Naquela noite, um bombeiro ganha poderes e vira o [[Guardião]]. O [[Projeto Cruzeiro]] funciona nessa época.",
        {...P, quando: "Antes da série", ordem: -0.5, local: "br-rio"}),
      E("br-ev-estatuto", "Evento", "Nasce o DEX", "Depois de Chicago", "O Congresso aprova o Estatuto do Extraordinário.",
        "Depois que [[Omni-Man]] destrói Chicago e deixa a Terra, o Congresso aprova o [[Estatuto do Extraordinário]] e nasce o [[DEX]]. O [[Projeto Cruzeiro]] é extinto e absorvido pelo DEX.",
        {...P, quando: "1ª temporada", ordem: 4.2, local: "br-brasilia"}),
      E("br-ev-adg", "Evento", "O Brasil limita a ADG", "Soberania desconfiada", "Fica claro que a ADG protege primeiro os EUA.",
        "Fica claro que a [[Agência de Defesa Global|ADG]] protege primeiro os EUA: a proteção química dela só foi aplicada lá. O Brasil limita a ADG em seu território.",
        {...P, quando: "2ª temporada", ordem: 5.5, local: "br-brasilia"}),
      E("br-ev-guerra", "Evento", "A Guerra Invencível", "O Brasil assiste pela TV", "O Brasil não é atacado, assiste a tudo pela TV e se divide.",
        "Mark rompe com [[Cecil Stedman|Cecil]] e acontece a Guerra Invencível. [[Conquest]] quase mata Mark e [[Eve Atômica|Eve]]. O [[Brasil]] não é atacado. Assiste a tudo pela TV, e o país se divide.",
        {...P, quando: "3ª temporada", ordem: 6.5, local: "br-brasil"}),
      E("br-ev-viltrum", "Evento", "Viltrum é destruído", "4ª temporada", "Ninguém de fora vem ajudar o Brasil.",
        "[[Viltrum]] é destruído. No Brasil, ninguém de fora vem ajudar.",
        {quando: "4ª temporada", ordem: 7.5, local: "inv-viltrum"}),
      E("br-ev-acordo", "Evento", "O acordo com Thragg", "Segredo de Estado", "Mark aceita o acordo de Thragg.",
        "Mark aceita o acordo de [[Thragg]]: 38 [[Viltrumitas|viltrumitas]] vivem escondidos na Terra. Ninguém no Brasil sabe do acordo, nem o governo.",
        {...M, quando: "4ª temporada", ordem: 7.6, local: "inv-terra"}),
      E("br-ev-agora", "Evento", "Começa a campanha", "Semanas depois", "O DEX tem uma única equipe, os Sentinelas.",
        "Semanas depois do fim da 4ª temporada. O [[DEX]] tem uma única equipe, os [[Sentinelas]]. A campanha começa aqui.",
        {...P, quando: "Agora", ordem: 9, local: "br-brasil"}),

      // =============== MESA ===============
      E("br-criando", "Outro", "Criando heróis", "Invencível Brasil", "Jovens Novatos, gente comum e poderes que cobram.",
        "**Ficha técnica:** categoria Jovem Novato (20 pontos de atributo, máximo 6, 2 poderes, Reputação 0). A equipe é recém-formada e não tem nome no começo: a mesa escolhe.\n\n**Gênero:** super-heróis com consequências, drama político e folclore brasileiro.\n\n**Tom:** sério e humano. O poder sempre cobra um preço pessoal. Sem personagens de piada.\n\n**Temas:** registro e liberdade, quem protege quem, segredos de Estado, um país grande demais para poucos heróis.\n\n**Codinomes:** surgem durante o jogo.\n\n**Ocupação:** os personagens começam como gente comum (vigilante, faxineira, estagiária, entregador, técnico de enfermagem e afins).\n\n**Custo:** todo poder cobra um preço, que pode ser físico, emocional ou social.\n\n**Início da campanha:** uma aventura de origem em que um acidente dá os poderes. Ela termina com o [[DEX]] exigindo o registro, e a mesa decide: registrar-se (a equipe vira reforço regional do DEX) ou fugir (a equipe vira um grupo de vigilantes).\n\n**Origens sugeridas:**\n\nSoro experimental, como os do antigo [[Projeto Cruzeiro|Cruzeiro]]: Soro Experimental.\n\nHerdeiro do [[Encante]]: [[Encanto]].\n\nAcidente industrial (mina, barragem, plataforma, fábrica): Fisiologia Alterada ou Irradiada.\n\nContato com o estranho ([[Magmanitas|magmanitas]], restos de invasões): Fisiologia Mutante ou Bioprojetada.\n\nNascido assim: Fisiologia Mutante.\n\n**Princípios dos jogadores:** o poder cobra. Herói não é polícia. A vida continua fora da luta. O jogador sabe coisas da série que o personagem não sabe. Escolhas têm peso. Sério, não sombrio.",
        {tags: ["Mesa"]}),
      E("br-siglas", "Outro", "Siglas e termos", "Glossário do cenário", "ADG, DEX, Encante, Estatuto e companhia.",
        "**ADG:** [[Agência de Defesa Global]], a agência secreta dos EUA.\n\n**Capas Ltda.:** proteção de supers por assinatura, ilegal no Brasil. Veja [[Capas Ltda.]]\n\n**Capas S.A.:** empresa americana de heróis corporativos. Veja [[Capas S.A.]]\n\n**Célula Jacaré:** facção sul-americana da Liga Lagarto, no Pantanal. Veja [[Célula Jacaré]].\n\n**Complexo Abismo:** prisão de supers do DEX, em Minas Gerais. Veja [[Complexo Abismo]].\n\n**DEX:** Departamento de Eventos Extraordinários. Veja [[DEX]].\n\n**Encante:** mundo dos seres do folclore brasileiro. Veja [[Encante]].\n\n**Estatuto do Extraordinário:** lei de registro obrigatório de supers. Veja [[Estatuto do Extraordinário]].\n\n**Magmanitas:** criaturas subterrâneas que comem minério de ferro. Veja [[Magmanitas]].\n\n**Ordem:** organização criminosa mundial de Set. Veja [[A Ordem]].\n\n**Projeto Cruzeiro:** antigo programa brasileiro de supers, extinto. Veja [[Projeto Cruzeiro]].\n\n**Rede do Olho Vermelho:** crime organizado com poderes, braço sul-americano da antiga Ordem. Veja [[Rede do Olho Vermelho]].\n\n**Sentinelas:** a única equipe de heróis do DEX. Veja [[Sentinelas]].\n\n**Vigilante:** super que age sem registro; pelo Estatuto, um criminoso.",
        {...P, tags: ["Mesa"]}),
      E("br-arquivomorto", "Outro", "Arquivo Morto", "One-shot de origem, 3h, Brasília", "Cinco funcionários do turno da noite do DEX ganham poderes.",
        "Cinco funcionários do turno da noite do [[DEX]] ganham poderes quando uma invasão ao setor secreto do [[Projeto Cruzeiro]] termina em explosão. A aventura passa por investigação, um interrogatório com [[Célia Duarte]] e um confronto com [[Maresia]] na Torre de TV, e termina na escolha do registro.\n\n**Personagens prontos (nomes provisórios):** Edson Ferreira, Luzia Ribeiro, Bianca Tavares, Thiago Nunes e Wesley Lopes.",
        {...M, tags: ["Mesa", "Aventura"], local: "br-brasilia"})
    ],
    segredos: [
      S("br-s-acordo", "br-ev-acordo", "Segredo de Estado", "O acordo viltrumita é segredo de Estado. O público não sabe, e o governo brasileiro também não foi informado."),
      S("br-s-viltrumita", "br-brasil", "O viltrumita brasileiro", "Um dos 38 [[Viltrumitas|viltrumitas]] do acordo vive no Brasil com nome humano, e só o mestre sabe quem é. Ainda não é vilão, mas qualquer erro pode romper o acordo."),
      S("br-s-setor", "br-dex", "O setor que não existe", "A divisão de Inteligência guarda os arquivos do [[Projeto Cruzeiro]] num setor que oficialmente não existe."),
      S("br-s-poroes", "br-cruzeiro", "O que ficou enterrado", "Os arquivos, as cobaias e os erros do projeto ficaram enterrados nos porões do [[DEX]]."),
      S("br-s-herdeiro", "br-cruzeiro", "O herdeiro do Cruzeiro", "Alguém de dentro do [[DEX]] está desenterrando os arquivos do projeto para recomeçá-lo e já produziu um soro novo (\"Lote 7\"). A identidade está em aberto. Em [[Arquivo Morto]], o crachá clonado de [[Otávio Prado]] aponta para ele, sem confirmar nada.", 1),
      S("br-s-otavio", "br-otavio", "O passado de Otávio", "Otávio Prado é ex-cientista do [[Projeto Cruzeiro]]. Conhece os segredos enterrados porque ajudou a enterrá-los."),
      S("br-s-brasa", "br-brasa", "O que Brasa sabe", "Brasa é a única dos [[Sentinelas]] que sabe o que há nos arquivos do [[Projeto Cruzeiro]]."),
      S("br-s-corposeco", "br-corposeco", "Quem ele foi", "O Corpo-Seco é o antigo coordenador do [[Projeto Cruzeiro]], que tratou os voluntários como cobaias. Morreu, mas a terra recusou o corpo dele."),
      S("br-s-bianca", "br-arquivomorto", "Bianca Tavares", "Bianca Tavares é filha de Sérgio Tavares, voluntário 14 do [[Projeto Cruzeiro]], morto no projeto.")
    ]
  };
})();
