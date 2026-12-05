/* Configuración de la zona privada.
   - allowedDomain: solo los correos de este dominio pueden crear acceso y entrar.
   - firebase: datos del proyecto de Firebase (Consola de Firebase → Configuración del proyecto → Tus apps → Web).
     Mientras esté vacío, el acceso funciona en «modo prueba» y se guarda solo en este navegador.
   - apps: las herramientas de Claude que abre la zona privada. Los datos siguen en la cuenta de Claude. */
window.CELTA_PRIVADO = {
  allowedDomain: "celtadeco.com",
  firebase: null,
  apps: {
    horas: "https://claude.ai/artifact/5cyi53N6qxLtmUEVJUeUt6",
    planos: "https://claude.ai/artifact/SweWBHMgumQd348hSjsZNx"
  }
};
