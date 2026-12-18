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
       match /site/conteudo {
         allow read: if true;
         allow write: if souEu();
       }
       match /capas/{id} {
         allow read: if true;
         allow write: if souEu() && request.resource.data.d.size() < 400000;
       }
     }
   }
   ```

   Com isso, qualquer pessoa vê o site, mas só você consegue salvar.
4. **Login:** vá em **Build > Authentication > Começar**. Em **Método de login**, ative o **Google**. Depois, em **Configurações > Domínios autorizados**, adicione `SEU-USUARIO.github.io`.
5. **Configuração:** vá em **Configurações do projeto** (engrenagem) **> Seus apps**, clique no ícone **Web `</>`** e registre o app (não precisa de Hosting). Ele vai mostrar um bloco `const firebaseConfig = { ... }`.
6. Abra o `firebase-config.js` no GitHub (clique no arquivo e depois no lápis para editar) e troque `const FIREBASE_CONFIG = null;` pelo bloco que o Firebase mostrou, mudando o nome para `FIREBASE_CONFIG`. Clique em **Commit changes**.

Pronto: entre em `https://SEU-USUARIO.github.io/#admin`, clique em **Entrar com Google**, edite e clique em **Salvar alterações**. A mudança aparece na hora para todo mundo.

> A configuração do Firebase não é senha. Ela pode ficar pública no GitHub, porque quem protege os dados são as regras do passo 3.

---

## Dicas

- **Imagem dos jogos:** no painel, clique em **Enviar imagem** para mandar uma imagem do seu computador ou celular. O site reduz a imagem sozinho para o formato de capa e guarda no Firebase. Se preferir, cole o link de uma imagem.
- **Ao vivo:** marque "Estou ao vivo agora" no painel quando começar a live e desmarque no fim.
- **Domínio próprio (depois):** é só comprar um domínio (ex.: `ojarlos.com.br` no registro.br), configurar em **Settings > Pages > Custom domain** e adicionar o domínio em "Domínios autorizados" no Firebase.
