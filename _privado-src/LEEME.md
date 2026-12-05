# Zona privada de Celta Deco (celtadeco.com/privado/)

Acceso con correo de Celta Deco y contraseña propia. Dentro: **Horas** y **Planos**.

Esta carpeta empieza por `_`, así que GitHub Pages no la publica. Aquí está el código fuente y las reglas de seguridad.

## Cómo funciona

- `privado/index.html`: pantalla para entrar o crear el acceso.
- `privado/horas/` y `privado/planos/`: las dos apps, copiadas de los artefactos de Claude.
- `privado/privado.js`: se genera desde `privado.js` de esta carpeta (`npm install && npm run build`).
  Da a las apps lo mismo que les daba Claude (guardar datos, saber quién eres, descargar archivos), pero con Firebase.
- `privado/config.js`: datos del proyecto de Firebase. **Mientras esté vacío, todo funciona en «modo prueba»**:
  el acceso y los datos se guardan solo en ese navegador.

## Conectarla a la nube (Firebase, gratis)

1. Entra en https://console.firebase.google.com con tu cuenta de Google y crea un proyecto (por ejemplo «celtadeco-privado»). Sin Google Analytics.
2. **Authentication** → Empezar → Método de acceso → activa **Correo electrónico/contraseña**.
3. **Authentication** → Configuración → Dominios autorizados → añade `celtadeco.com`.
4. **Firestore Database** → Crear base de datos → ubicación `eur3 (Europa)` → modo producción.
   En la pestaña **Reglas**, pega el contenido de `firestore.rules` y publica.
5. Configuración del proyecto (rueda) → Tus apps → icono web `</>` → registra la app «Zona privada».
   Copia el bloque `firebaseConfig` y pégalo en `privado/config.js` en lugar de `firebase: null`.
6. Entra en celtadeco.com/privado/, pulsa **Crear mi acceso**, usa tu correo de Celta Deco y tu contraseña, y confirma el enlace que te llega.
7. Ya dentro, vuelve a Firebase → Authentication → Configuración → Acciones de usuario → **desactiva «Habilitar la creación»**.
   Así nadie más puede registrarse.

Opcional: adjuntar facturas en PDF o foto en Horas necesita **Storage**, que en Firebase pide activar el plan de pago por uso
(con este volumen sigue costando 0 €, pero piden tarjeta). Si lo activas, pega `storage.rules` en Storage → Reglas
y pon `useStorage: true` en `privado/config.js`.

## Lo que no funciona fuera de Claude

- **Planos → «Traer de tienda» (sacar medidas con IA)**: usa la IA de Claude. En la web avisa de que hay que usarlo desde Claude.
- **Planos → instalar como app del Mac**: es una función de Claude. En la web se puede añadir a la pantalla de inicio desde el navegador.
- **Horas → «Pedir factura a Claude»**: en la web se cambia por **«Copiar resumen para Claude»**, que copia los registros
  y la previsión para pegárselos a Claude en un chat y que prepare la factura.

## Datos

Cada cuenta guarda sus datos en `u/{id}/…`. Los planos publicados para clientes van a `shared/{id}` y se pueden ver con el enlace
`celtadeco.com/privado/planos/#ver-{id}` sin entrar.
