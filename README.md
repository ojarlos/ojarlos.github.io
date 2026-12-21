# Site do oJarlos

Site estático: não precisa de servidor nem de build. Os arquivos são:

- `index.html`: o site inteiro (visual e código).
- `dados.js`: conteúdo inicial, usado até você salvar algo pelo painel.
- `firebase-config.js`: liga o painel de admin ao Firebase.
- `img/`: arte de fundo e avatar.

O painel de admin fica em `seusite/#admin` (tem um link "Área do Jarlos" no rodapé).

---

## Parte 1: colocar o site no ar (GitHub Pages, grátis)

1. Crie uma conta em https://github.com (se ainda não tiver).
2. Crie um repositório novo chamado `ojarlos.github.io`, trocando `ojarlos` pelo seu nome de usuário do GitHub, e deixe-o **público**.
3. No repositório, clique em **Add file > Upload files** e arraste todos os arquivos desta pasta, incluindo a pasta `img`. Depois clique em **Commit changes**.
4. Vá em **Settings > Pages**. Em "Source", escolha **Deploy from a branch**, depois a branch **main** e a pasta **/ (root)**, e clique em **Save**.
5. Em cerca de 1 minuto o site estará em `https://SEU-USUARIO.github.io`.

---

## Parte 2: ligar o painel de admin (Firebase, grátis)

1. Acesse https://console.firebase.google.com com a sua conta Google e clique em **Criar projeto**. Pode chamar de `ojarlos-site` e desligar o Google Analytics.
2. **Banco de dados:** vá em **Build > Firestore Database > Criar banco de dados**, escolha a região `southamerica-east1` (São Paulo) e o modo de produção.
3. Na aba **Regras** do Firestore, apague tudo, cole o texto abaixo (troque pelo seu e-mail do Google) e clique em **Publicar**:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       function souEu() {
         return request.auth != null
           && request.auth.token.email == "SEU-EMAIL@gmail.com"
           && request.auth.token.email_verified == true;
       }
       // portal do mestre: jogador liberado por você
       function jogador() {
         return request.auth != null
           && exists(/databases/$(database)/documents/portal_jogadores/$(request.auth.uid))
           && get(/databases/$(database)/documents/portal_jogadores/$(request.auth.uid)).data.aprovado == true;
       }
       match /site/conteudo {
         allow read: if true;
         allow write: if souEu();
       }
       match /capas/{id} {
         allow read: if true;
         allow write: if souEu() && request.resource.data.d.size() < 400000;
       }
       // votação: cada visitante (login anônimo) tem um voto, que pode trocar
       match /votos/{uid} {
         allow read: if true;
         allow create, update: if request.auth != null && request.auth.uid == uid
           && request.resource.data.keys().hasOnly(['jogo', 'rodada', 't'])
           && request.resource.data.jogo is string && request.resource.data.jogo.size() <= 120
           && request.resource.data.rodada is int && request.resource.data.t is int;
         allow delete: if souEu();
       }
       // sugestões: qualquer visitante envia, só você lê e apaga
       match /sugestoes/{id} {
         allow create: if request.auth != null
           && request.resource.data.keys().hasOnly(['tipo', 'titulo', 'texto', 'nome', 'uid', 't'])
           && request.resource.data.uid == request.auth.uid
           && request.resource.data.tipo is string && request.resource.data.tipo.size() <= 30
           && request.resource.data.titulo is string && request.resource.data.titulo.size() > 0 && request.resource.data.titulo.size() <= 120
           && request.resource.data.texto is string && request.resource.data.texto.size() <= 500
           && request.resource.data.nome is string && request.resource.data.nome.size() <= 60
           && request.resource.data.t is int
           // anti-spam: o envio tem que vir junto com o carimbo do visitante (ver "limites" abaixo)
           && getAfter(/databases/$(database)/documents/limites/$(request.auth.uid)).data.t == request.time;
         allow read, delete: if souEu();
       }
       // anti-spam: cada visitante só consegue mandar 1 sugestão (ou fan art) por minuto
       match /limites/{uid} {
         allow create: if request.auth != null && request.auth.uid == uid
           && request.resource.data.keys().hasOnly(['t']) && request.resource.data.t == request.time;
         allow update: if request.auth != null && request.auth.uid == uid
           && request.resource.data.keys().hasOnly(['t']) && request.resource.data.t == request.time
           && request.time > resource.data.t + duration.value(60, 's');
       }
       // ===== portal do mestre (ojarlos.github.io/rpg) =====
       match /portal/{doc} {
         allow read: if true;
         allow write: if souEu();
       }
       // cada jogador entra com Google e pede acesso; só você libera e escolhe o herói
       match /portal_jogadores/{uid} {
         allow read: if souEu() || (request.auth != null && request.auth.uid == uid);
         allow create: if request.auth != null && request.auth.uid == uid
           && request.auth.token.email_verified == true
           && request.resource.data.keys().hasOnly(['nome', 'email', 'foto', 'aprovado', 'personagem', 't'])
           && request.resource.data.aprovado == false && request.resource.data.personagem == ''
           && request.resource.data.nome is string && request.resource.data.nome.size() > 0 && request.resource.data.nome.size() <= 60
           && request.resource.data.email == request.auth.token.email
           && request.resource.data.foto is string && request.resource.data.foto.size() <= 500
           && request.resource.data.t is int;
         allow update, delete: if souEu();
       }
       // verbetes e segredos: o jogador só lê o que o herói dele sabe
       match /portal_entradas/{id} {
         allow read: if resource.data.visivel == 'publico' || souEu()
           || (jogador() && (resource.data.visivel == 'todos' || request.auth.uid in resource.data.leitores));
         allow write: if souEu();
       }
       match /portal_segredos/{id} {
         allow read: if resource.data.visivel == 'publico' || souEu()
           || (jogador() && (resource.data.visivel == 'todos' || request.auth.uid in resource.data.leitores));
         allow write: if souEu();
       }
     }
   }
   ```

   Com isso, qualquer pessoa vê o site, mas só você consegue salvar.
4. **Login:** vá em **Build > Authentication > Começar**. Em **Método de login**, ative o **Google** e também o **Anônimo** (é o que deixa a galera votar e mandar sugestões sem criar conta). Depois, em **Configurações > Domínios autorizados**, adicione `SEU-USUARIO.github.io`.
5. **Configuração:** vá em **Configurações do projeto** (engrenagem) **> Seus apps**, clique no ícone **Web `</>`** e registre o app (não precisa de Hosting). Ele vai mostrar um bloco `const firebaseConfig = { ... }`.
6. Abra o `firebase-config.js` no GitHub (clique no arquivo e depois no lápis para editar) e troque `const FIREBASE_CONFIG = null;` pelo bloco que o Firebase mostrou, mudando o nome para `FIREBASE_CONFIG`. Clique em **Commit changes**.

Pronto: entre em `https://SEU-USUARIO.github.io/#admin`, clique em **Entrar com Google**, edite e clique em **Salvar alterações**. A mudança aparece na hora para todo mundo.

> A configuração do Firebase não é senha. Ela pode ficar pública no GitHub, porque quem protege os dados são as regras do passo 3.

---

## Parte 3: jogos automáticos (Steam e PlayStation)

Uma tarefa do GitHub roda a cada 3 horas, busca seus jogos recentes, horas e conquistas/troféus, e grava em `auto/jogos.json`. O site lê esse arquivo sozinho. Suas chaves ficam guardadas como segredo no GitHub e ninguém vê.

**O que aparece no site**
- Na missão atual: a % de conquistas/troféus, quantos você pegou e as horas jogadas (quando o nome bate com um jogo da Steam ou PlayStation).
- "Jogou recentemente": os outros jogos que você abriu nas últimas 2 semanas.
- No painel, a caixa **Steam e PlayStation** mostra os jogos que parecem zerados (platina, 100% ou conquista final). Clique em **Confirmar** ou **Não zerei** e depois em **Salvar alterações**.
- Também no painel: marque **Missão atual automática** para o site mostrar sozinho o último jogo que você abriu.

**Passo 1: chave da Steam**
1. Entre em https://steamcommunity.com/dev/apikey (logado na Steam).
2. Em "Domain Name" escreva `ojarlos.github.io`, aceite os termos e clique em Register.
3. Copie a chave (Key) que aparecer.

**Passo 2: seu perfil Steam**
1. Abra seu perfil na Steam e copie o endereço. Se for `steamcommunity.com/id/NOME`, use só o NOME. Se for `steamcommunity.com/profiles/7656...`, use o número.
2. No perfil: Editar perfil > Configurações de privacidade. Deixe **Meu perfil** e **Detalhes do jogo** como **Público**, e desmarque "Sempre manter o tempo de jogo total privado".

**Passo 3: código da PlayStation (NPSSO)**
1. Entre em https://www.playstation.com e faça login.
2. Na mesma janela, abra https://ca.account.sony.com/api/v1/ssocookie
3. Aparece algo como `{"npsso":"abc123..."}`. Copie só o código entre aspas depois de `npsso` (64 letras e números).
4. Esse código vence em uns 2 meses. Quando vencer, o painel mostra um aviso em vermelho e o GitHub te manda um e-mail. Aí é só repetir este passo e trocar o segredo.

**Passo 4: colocar no GitHub**
1. No repositório, vá em **Settings > Secrets and variables > Actions > New repository secret**.
2. Crie três segredos, com estes nomes exatos:
   - `STEAM_API_KEY`: a chave do passo 1
   - `STEAM_ID`: o nome ou número do passo 2
   - `PSN_NPSSO`: o código do passo 3
3. Vá na aba **Actions**, clique em **Atualizar jogos (Steam e PlayStation)** > **Run workflow** para rodar na hora. Depois disso ele roda sozinho.

Se quiser usar só uma plataforma, é só não criar os segredos da outra.

**Jogos sem platina:** no painel, na caixa Steam e PlayStation, cada jogo recente tem uma lista "Fim da história". Escolha a conquista ou troféu que você ganha ao terminar a história e salve. Quando você ganhar, o jogo aparece como zerado pra confirmar.

**Zerou a missão atual?** Se o jogo da missão atual for zerado (platina, 100% ou a conquista de fim da história), ele vai sozinho para "Missões cumpridas" e o primeiro da fila vira a missão atual. O site já mostra a troca na hora e, quando você abrir o painel, ela fica salva.

## Parte 4: portal do mestre (aba RPG)

A aba **RPG** do site leva para `https://ojarlos.github.io/rpg/`, o portal da sua campanha: wiki do universo, linha do tempo e personagens. As mesas, fichas e ideias da galera continuam no site, em `https://ojarlos.github.io/#mesas` (tem link no rodapé do portal).

**Ligar (uma vez só):** no Firebase, abra **Firestore Database > Regras**, cole as regras da Parte 2 inteiras (elas já incluem o portal), troque `SEU-EMAIL@gmail.com` pelo seu e-mail e clique em **Publicar**.

**Como você usa (mestre)**
1. Entre em `ojarlos.github.io/rpg` e clique em **Entrar** com a mesma conta Google do painel. Você vê tudo e ganha as abas **Jogadores** e **Mundo**.
2. Em **Mundo**, dê nome, introdução e capa para o universo.
3. Na **Wiki**, crie verbetes (personagem, lugar, organização, evento, poder, item). Escreva `[[Nome de outro verbete]]` no texto para criar um link. Preencha **Quando** e **Ordem** para o verbete entrar na linha do tempo.
4. Nos heróis da mesa, marque **Herói de jogador**.
5. Em cada verbete escolha quem vê: **Público** (qualquer visitante), **Todos os jogadores**, **Só alguns personagens** ou **Só o mestre** (rascunho).
6. Use **Segredos e revelações** para partes que só alguns heróis sabem. Cada segredo tem a sua lista de quem sabe.
7. No topo, **Ver como** mostra o portal exatamente como um herói (ou um visitante) vê.

**Como os jogadores entram**
1. Mande o link `ojarlos.github.io/rpg`. O jogador clica em **Entrar** com Google e pede acesso.
2. Em **Jogadores**, clique em **Liberar** e escolha o herói dele.
3. Pronto: ele vê o que é de todos os jogadores, o verbete do próprio herói e os segredos que o herói dele sabe. O resto fica protegido pelas regras do Firebase, então nem olhando o código dá para ver.

**Testar sem mexer em nada:** abra `ojarlos.github.io/rpg/?teste`. Aparece um universo de exemplo salvo só no seu navegador, com um seletor para ver como mestre, jogador ou visitante.

---

## Dicas

- **Imagem dos jogos:** no painel, clique em **Enviar imagem** para mandar uma imagem do seu computador ou celular. O site reduz a imagem sozinho para o formato de capa e guarda no Firebase. Se preferir, cole o link de uma imagem.
- **Ao vivo:** marque "Estou ao vivo agora" no painel quando começar a live e desmarque no fim.
- **Domínio próprio (depois):** é só comprar um domínio (ex.: `ojarlos.com.br` no registro.br), configurar em **Settings > Pages > Custom domain** e adicionar o domínio em "Domínios autorizados" no Firebase.
