# Flujo del acceso con Microsoft

Diseño que cumple `requisitos-acceso-microsoft.md`. Los números RF/RNF remiten a ese documento.

## 1. Lo que ya existe y se aprovecha

Revisado en el backend (`eci-mycampus-backend`):

- Roles `INVITADO`, `ESTUDIANTE`, `DOCENTE`, `ENTRENADOR`, `MODERADOR` y `ADMIN`; el perfil ya tiene `isAuthorizedOrganizer` y `habeasDataAcceptedAt`.
- Los eventos nacen en estado `PENDIENTE_APROBACION`: la solicitud de eventos (RF-19, RF-21) ya está en el modelo y hay que verificar sus rutas y permisos, no construirla desde cero.
- Refresh token con hash, rotación y revocación; auditoría; política de límites de intentos; interruptor `allowLocalRegistration`.

Lo que falta:

- `User.passwordHash` es obligatorio; hay que permitir cuentas sin contraseña.
- No hay campo para el identificador de Microsoft ni para el tenant.
- `habeasDataAcceptedAt` se llena solo al crear el perfil, y no guarda la versión del texto aceptado.
- No hay rutas de Microsoft ni pantalla de bienvenida.

## 2. Recorrido de la persona

```mermaid
sequenceDiagram
    autonumber
    actor P as Persona
    participant F as Frontend (Vercel)
    participant B as Backend (Azure)
    participant M as Microsoft Entra ID

    P->>F: Abre /login (o intenta ver eventos)
    F->>P: Pantalla Acceder (Microsoft o invitado)
    P->>F: Toca "Iniciar sesión con Microsoft"
    F->>B: GET /api/v1/auth/microsoft?volver=/radar
    B->>B: Guarda state, nonce y PKCE (cookie firmada, 10 min) y la ruta volver validada
    B-->>P: 302 a Microsoft (login.microsoftonline.com/<tenant>)
    P->>M: Inicia sesión con su cuenta de la Escuela
    M-->>P: 302 al callback con code + state
    P->>B: GET /api/v1/auth/microsoft/callback?code&state
    B->>B: Verifica state y PKCE
    B->>M: Intercambia code por tokens
    M-->>B: id_token (+ access_token si hay foto)
    B->>B: Valida firma, emisor, audiencia, nonce, tenant y dominio
    alt Cuenta que no es de la Escuela
        B-->>P: 302 /login?error=dominio
    else Persona nueva
        B->>B: Crea sesión "pendiente de bienvenida" (sin perfil)
        B-->>P: 302 /bienvenida?volver=...
        P->>F: Lee el aviso y acepta
        F->>B: POST /api/v1/auth/microsoft/aceptar
        B->>B: Crea usuario, perfil y registro de aceptación
        B-->>P: Cookie de refresco HttpOnly, 302 a volver
    else Persona que ya existe
        B->>B: Actualiza nombre y foto, rota su sesión
        B-->>P: Cookie de refresco HttpOnly, 302 a volver
    end
    P->>F: Carga la ruta de destino
    F->>B: POST /auth/refresh y GET /auth/me
    B-->>F: Token de acceso (en memoria) y perfil
```

## 3. Pantallas

| Pantalla | Quién la ve | Qué hace |
| --- | --- | --- |
| **Acceder** (`/login`) | Todos | Botón de Microsoft, «Entrar como invitado», aviso con enlace a privacidad. Muestra el mensaje de `?error=` |
| **Portada del campus** (`/`) | Invitado | Presenta el campus, las carreras y el mapa. Explica que los eventos son de la comunidad e invita a entrar |
| **Radar** (`/`) | Comunidad | Lo que hoy es el inicio |
| **Bienvenida** (`/bienvenida`) | Persona nueva, con sesión pendiente | Qué datos se usan, para qué, enlace a `/privacidad`, casilla de aceptar y botón «Continuar». Sin aceptar no se entra |
| **Perfil** | Comunidad | Foto (usar la de Microsoft o iniciales), carrera y semestre editables |

Reglas del frontend:

- Un invitado que abre una ruta de la comunidad va a `/login?volver=<ruta>`, y regresa a ella al terminar.
- Mientras la sesión se restaura, no se muestra la portada del invitado: hay un estado de carga para no parpadear.
- La navegación del invitado no incluye radar, agenda ni mis eventos.
- Si el backend responde 401 en una ruta de la comunidad, se trata como invitado y se envía a `/login`.

## 4. Backend

### Rutas nuevas

| Ruta | Función |
| --- | --- |
| `GET /api/v1/auth/microsoft` | Valida `volver` (solo ruta interna que empiece por `/` y no por `//`), prepara state, nonce y PKCE y redirige a Microsoft |
| `GET /api/v1/auth/microsoft/callback` | Cierra el intercambio y decide entre rechazar, ir a bienvenida o iniciar sesión |
| `POST /api/v1/auth/microsoft/aceptar` | Con la sesión pendiente y la aceptación expresa, crea el perfil e inicia sesión |

Las rutas de contraseña (`/register`, `/login`, recuperación) se apagan en producción con `allowLocalRegistration` y la bandera equivalente de login local.

### Validaciones del callback

1. `state` coincide con el guardado y no ha caducado (10 min); el código PKCE verifica.
2. El `id_token` tiene firma válida (claves públicas de Microsoft), `iss` y `aud` correctos y `nonce` igual al enviado.
3. El `tid` (tenant) está en la lista permitida (`MICROSOFT_ALLOWED_TENANTS`).
4. El correo termina en `@mail.escuelaing.edu.co` o `@escuelaing.edu.co`. Se toma de un dato verificado del token (`preferred_username` o `email`), nunca de un campo que la persona edite.
5. La cuenta está activa (`isActive`). Si no, `/login?error=desactivada`.

### Cambios de datos

- `User.passwordHash` pasa a opcional.
- Nuevos campos: `microsoftOid` (único), `microsoftTenantId` y `lastLoginAt`.
- Registro de aceptación de datos con la versión del texto (`dataConsentVersion`) y la fecha. La versión sale de una constante que se sube cada vez que cambia el texto.
- Una persona existente que se registró antes por contraseña se vincula por correo la primera vez que entra con Microsoft.

### Roles

- Entra como `ESTUDIANTE` si el correo es `@mail.…` y como `DOCENTE` si es `@escuelaing.edu.co`.
- `isAuthorizedOrganizer` y el rol de aprobador se asignan por la lista `EVENT_APPROVER_EMAILS` (o una tabla). Se recalcula en cada ingreso, así quitar un correo de la lista quita el permiso.
- Ninguna ruta permite subir de rol. `ADMIN` solo sale del seed.

### Protección de eventos (RF-15)

Las rutas de eventos, radar, agenda e inscripciones pasan a exigir sesión (`requireAuth`). El mapa, las carreras y la privacidad siguen públicos. Un test debe comprobar que sin sesión cada ruta de eventos responde 401.

## 5. Sesión

- El token de acceso vive en memoria del navegador.
- La cookie de refresco es `HttpOnly`, `Secure` y `SameSite=Lax`, dura 7 días y rota con cada uso.
- Al rotar, el backend revalida con Microsoft (un intercambio de refresh o una consulta de la cuenta). Si la cuenta ya no existe, revoca la sesión y el frontend vuelve a `/login`.
- Cerrar sesión revoca el refresh token y borra la cookie. No toca la sesión de Microsoft.
- Todo pasa por el mismo origen gracias al rewrite de `/api/v1/*`. El inicio de sesión funciona solo en el dominio estable y en `localhost`.

## 6. Qué pasa cuando algo sale mal

| Situación | Resultado | Mensaje |
| --- | --- | --- |
| La cuenta no es de la Escuela | `/login?error=dominio` | «Esa cuenta no es de la Escuela. Entra con tu correo institucional» |
| La persona cancela en Microsoft | `/login?error=cancelado` | «Cancelaste el acceso. Puedes intentarlo de nuevo» |
| `state` caducado o repetido | `/login?error=expirado` | «El intento caducó. Empieza de nuevo» |
| Microsoft no responde | `/login?error=servicio` | «Microsoft no está respondiendo. Prueba en unos minutos» |
| Cuenta desactivada en nuestra base | `/login?error=desactivada` | «Tu acceso está desactivado. Escribe al contacto de la Escuela» |
| Demasiados intentos | 429 | «Demasiados intentos. Espera unos minutos» |
| No acepta la bienvenida | No se crea nada; vuelve a `/login` | — |

Los mensajes son de Manchas en el tono de la app. No se muestran detalles técnicos ni identificadores de Microsoft.

## 7. Seguridad y privacidad

- El secreto de cliente solo existe en el backend (variable de entorno o Key Vault); nunca en `NEXT_PUBLIC_*`.
- `volver` no admite direcciones externas.
- No se guarda el `id_token` ni el `access_token` de Microsoft, solo lo necesario del perfil.
- La foto se descarga una vez, se guarda su dirección o una copia propia, y se pide solo si la persona la acepta en el perfil.
- Cada ingreso, rechazo y aceptación queda en la auditoría con la IP, sin datos de más.
- `/privacidad` se actualiza con foto, identificador de Microsoft, carrera, semestre y la finalidad de la lista de aprobadores.

## 8. Variables nuevas

| Variable | Dónde | Para qué |
| --- | --- | --- |
| `MICROSOFT_CLIENT_ID` | Backend | ID de la aplicación |
| `MICROSOFT_CLIENT_SECRET` | Backend (secreto) | Secreto de cliente; anotar caducidad |
| `MICROSOFT_ALLOWED_TENANTS` | Backend | Lista de tenants permitidos |
| `MICROSOFT_REDIRECT_URI` | Backend | `https://<dominio>/api/v1/auth/microsoft/callback` |
| `EVENT_APPROVER_EMAILS` | Backend | Correos que aprueban solicitudes |
| `NEXT_PUBLIC_MICROSOFT_LOGIN_URL` | Frontend, al compilar | `/api/v1/auth/microsoft` |

## 9. Fases de construcción

1. **Entra de desarrollo.** Tenant de prueba gratuito, registro con retorno a `localhost`, y datos de ejemplo.
2. **Backend:** esquema, rutas de Microsoft, validaciones, sesión pendiente, roles y auditoría, con tests de cada rechazo de la sección 6.
3. **Protección de eventos:** rutas con sesión, y tests de 401.
4. **Frontend:** bienvenida, portada del invitado, redirecciones, estados de error y perfil con foto, carrera y semestre.
5. **Privacidad y retiro del acceso de pruebas.**
6. **Con TI:** registro real, tenants, dominio y secreto. Cambian solo las variables.
7. **Segunda fase:** aplicación nativa con su propia plataforma en Entra.

Las fases 1 a 5 no dependen de TI.
