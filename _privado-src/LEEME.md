# Zona privada de Celta Deco (celtadeco.com/privado/)

Acceso con correo de Celta Deco y contraseña propia. Dentro hay dos botones que abren **Horas** y **Planos** en Claude.

Los datos de Horas y Planos **no** están en la web: siguen en la cuenta de Claude, sincronizados en el iPhone, en el Mac y con Claude.
Esta carpeta empieza por `_`, así que GitHub Pages no la publica.

## Archivos

- `privado/index.html`: pantalla para entrar, crear el acceso o recuperar la contraseña, y el panel con los dos botones.
- `privado/config.js`: dominio permitido, datos de Firebase y enlaces a las herramientas de Claude.
- `privado/privado.js`: se genera desde `privado.js` de esta carpeta (`npm install && npm run build`).

Mientras `firebase` esté vacío en `config.js`, el acceso funciona en **modo prueba** (solo en ese navegador).

## Conectar el acceso (Firebase, gratis)

1. Entra en https://console.firebase.google.com con tu cuenta de Google y crea un proyecto (por ejemplo «celtadeco-privado»). Sin Google Analytics.
2. **Authentication** → Empezar → Método de acceso → activa **Correo electrónico/contraseña**.
3. **Authentication** → Configuración → Dominios autorizados → añade `celtadeco.com`.
4. Configuración del proyecto (rueda) → Tus apps → icono web `</>` → registra la app «Zona privada».
   Copia el bloque `firebaseConfig` y pégalo en `privado/config.js` en lugar de `firebase: null`.
5. Entra en celtadeco.com/privado/, pulsa **Crear mi acceso**, usa tu correo de Celta Deco y tu contraseña, y confirma el enlace que te llega.
6. Vuelve a Firebase → Authentication → Configuración → Acciones de usuario → **desactiva «Habilitar la creación»**, para que nadie más pueda registrarse.

## Seguridad

La contraseña de la web es la puerta de entrada. Además, Horas y Planos solo se abren con tu sesión de Claude:
aunque alguien viera los enlaces, sin tu cuenta de Claude no puede ver nada.
