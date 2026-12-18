// ===================================================================
//  LIGAÇÃO COM O FIREBASE (painel de admin)
//  Enquanto FIREBASE_CONFIG for null, o painel funciona em "modo de teste":
//  as mudanças ficam salvas só no navegador de quem editou.
//  Depois de criar o projeto no Firebase, cole aqui a configuração
//  (Configurações do projeto > Seus apps > Web) e o seu e-mail do Google.
//  Esses dados não são senha: podem ficar públicos.
// ===================================================================

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBVOr5c896ODFs0Rf36LbKfdrU_l9BKCSs",
  authDomain: "ojarlos-site.firebaseapp.com",
  projectId: "ojarlos-site",
  storageBucket: "ojarlos-site.firebasestorage.app",
  messagingSenderId: "598936531450",
  appId: "1:598936531450:web:087b715cbf7186e9dcb443"
};
/* Exemplo de como fica preenchido:
const FIREBASE_CONFIG = {
  apiKey: "...",
  authDomain: "ojarlos-site.firebaseapp.com",
  projectId: "ojarlos-site",
  storageBucket: "ojarlos-site.appspot.com",
  messagingSenderId: "...",
  appId: "..."
};
*/
