/* Configuración de la zona privada.
   - allowedDomain: solo los correos de este dominio pueden crear acceso y entrar.
   - firebase: datos del proyecto de Firebase (Consola de Firebase → Configuración del proyecto → Tus apps → Web).
     Si se deja en null, el acceso funciona en «modo prueba» y se guarda solo en este navegador.
     (Estos datos no son secretos: Firebase está pensado para que vayan en la web.)
   - apps: las herramientas de Claude que abre la zona privada. Los datos siguen en la cuenta de Claude. */
window.CELTA_PRIVADO = {
  allowedDomain: "celtadeco.com",
  firebase: {
    apiKey: "AIzaSyAs26dChOjXmbhsHXQdNfNULRJtAvduCYM",
    authDomain: "celtadeco-privado.firebaseapp.com",
    projectId: "celtadeco-privado",
    appId: "1:515466469865:web:449f004579a61e67c7eb78"
  },
  apps: {
    horas: "https://claude.ai/artifact/5cyi53N6qxLtmUEVJUeUt6",
    planos: "https://claude.ai/artifact/SweWBHMgumQd348hSjsZNx"
  }
};
