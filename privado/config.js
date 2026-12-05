/* Configuración de la zona privada.
   - allowedDomain: solo los correos de este dominio pueden crear acceso y entrar.
   - firebase: se rellena con los datos del proyecto de Firebase (Consola de Firebase → Configuración del proyecto → Tus apps → Web).
     Mientras esté vacío, la zona privada funciona en «modo prueba» y guarda todo solo en este navegador.
   - useStorage: ponlo a true solo si activas Firebase Storage (para adjuntar facturas en PDF o foto). */
window.CELTA_PRIVADO = {
  allowedDomain: "celtadeco.com",
  firebase: null,
  useStorage: false
};
