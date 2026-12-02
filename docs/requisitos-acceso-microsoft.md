# Requisitos del acceso con Microsoft

Estado: acordado en conversación con el equipo; pendiente de revisión por la Escuela y por TI.
Complementa `acceso-microsoft.md` (qué hace cada lado) y `plano-arquitectura.md` (dónde corre cada pieza).

## 1. Alcance

ECI MyCampus no tiene registro propio. Se entra con la cuenta Microsoft de la Escuela o como invitado. Este documento fija lo que debe cumplir ese acceso antes de diseñarlo e implementarlo.

## 2. Requisitos funcionales

### Quién entra

- **RF-01.** Pueden entrar estudiantes (`@mail.escuelaing.edu.co`) y docentes o administrativos (`@escuelaing.edu.co`).
- **RF-02.** Egresados y cuentas externas no entran.
- **RF-03.** La regla de dominio y de tenant la aplica el backend. El frontend no la garantiza.
- **RF-04.** Si la cuenta no es de la Escuela, la persona vuelve a `/login?error=dominio`. Cualquier otro fallo vuelve a `/login?error=<motivo>`.

### Primer ingreso y datos

- **RF-05.** En el primer ingreso, el perfil se crea automáticamente, sin lista previa.
- **RF-06.** Antes de crear el perfil se muestra una pantalla de bienvenida con aceptación expresa del tratamiento de datos (Ley 1581 de 2012): qué datos se usan, para qué y enlace a `/privacidad`. Se registra la fecha y la versión del texto aceptado. Sin aceptación no se crea el perfil.
- **RF-07.** Se guardan: nombre, correo institucional e identificador estable de Microsoft (`oid`), que vincula la cuenta aunque cambie el correo.
- **RF-08.** La foto de Microsoft es opcional. Si no existe o la persona no la quiere, se muestran las iniciales.
- **RF-09.** Carrera y semestre los elige la persona en su perfil y son opcionales. No están verificados.

### Sesión

- **RF-10.** La sesión dura 7 días. Al renovarla se revalida con Microsoft; si la cuenta ya no existe o fue desactivada, el acceso se corta.
- **RF-11.** Cerrar sesión cierra solo la sesión de ECI MyCampus, no la de Microsoft.
- **RF-12.** Después de entrar, la persona vuelve a la ruta interna donde estaba (`volver`). El backend acepta solo rutas internas.

### Qué ve cada quien

- **RF-13.** El invitado ve: portada del campus con invitación a entrar, mapa (con la aceptación previa de Mapbox), carreras y privacidad. No ve eventos ni radar.
- **RF-14.** La comunidad autenticada ve todos los eventos, el radar, la agenda, sus inscripciones y su perfil. No hay públicos distintos por carrera, facultad o rol.
- **RF-15.** El backend rechaza sin sesión cualquier dato de eventos. Esconder la pantalla en el frontend no basta.
- **RF-16.** Los eventos salen del `sitemap` y de lo indexable por buscadores.

### Roles

- **RF-17.** Todos entran como estudiante o personal según el dominio de su cuenta.
- **RF-18.** Nadie puede volverse administrador desde la aplicación.
- **RF-19.** Los estudiantes pueden enviar la solicitud de un evento (por ejemplo, una actividad académica). La aprueba o rechaza el personal aprobador.
- **RF-20.** El personal aprobador sale de una lista de correos definida por la Escuela, guardada en la configuración o en la base de datos, no en el código.
- **RF-21.** La función de solicitud de eventos es nueva y se diseña aparte del acceso. Hay que revisar qué tiene ya el backend.

### Plataformas

- **RF-22.** El acceso funciona en la web, también abierta en el celular.
- **RF-23.** Una aplicación nativa también debe usar Microsoft. Queda como segunda fase: necesita otra plataforma registrada en Entra y un flujo con tokens en lugar de cookies.

### Cuenta de pruebas

- **RF-24.** El «acceso de pruebas» provisional se elimina del código y del despliegue antes de producción. Las demostraciones usan una cuenta real de prueba de la Escuela.

## 3. Requisitos no funcionales

- **RNF-01. Seguridad del flujo.** Se usan `state`, `nonce` y PKCE. El token de identidad se valida: firma, emisor, audiencia y tenant.
- **RNF-02. Secretos.** El secreto de cliente vive en un almacén seguro (Key Vault) y nunca en el repositorio, en el frontend ni en la imagen. Se anota su fecha de caducidad y quién lo renueva.
- **RNF-03. Mismo origen.** El frontend reenvía `/api/v1/*` al backend para que la cookie de refresco sea de primera parte y `HttpOnly`.
- **RNF-04. Escala.** Piloto de cientos de personas este semestre. Se diseña sin guardar estado en el backend para poder crecer, sin construir de más.
- **RNF-05. Tenants.** El backend acepta una lista de tenants permitidos, porque aún no se sabe si estudiantes y personal comparten uno.
- **RNF-06. Límite de intentos.** Los endpoints de acceso llevan límite de intentos.
- **RNF-07. Auditoría.** Los ingresos y rechazos quedan registrados sin guardar datos de más.
- **RNF-08. Privacidad.** `/privacidad` se actualiza con la foto, el identificador de Microsoft, la carrera y el semestre.

## 4. Despliegue

- **DEP-01.** El frontend se despliega en Vercel. El backend y PostgreSQL, en Azure Container Apps.
- **DEP-02.** Microsoft exige una dirección de retorno exacta. Las URL de vista previa de Vercel cambian en cada despliegue, por lo que el inicio de sesión funciona solo en el dominio estable y en `localhost`.
- **DEP-03.** `NEXT_PUBLIC_MICROSOFT_LOGIN_URL` se fija al compilar. `INTERNAL_API_URL` apunta al backend en Azure.
- **DEP-04.** Hace falta un dominio fijo con HTTPS antes de pedir el registro de la aplicación a TI.

## 5. Lo que cambia respecto a lo que existe hoy

- El radar y el detalle de eventos dejan de ser públicos.
- La portada del invitado es una pantalla nueva.
- La pantalla de bienvenida con aceptación de datos es nueva.
- El perfil gana foto, carrera y semestre editables.
- El backend necesita rutas de Microsoft, cuentas sin contraseña y un campo para el `oid`.
- La solicitud y aprobación de eventos es una función nueva.

## 6. Preguntas abiertas

| # | Pregunta | A quién |
| --- | --- | --- |
| 1 | ¿Estudiantes y personal están en el mismo tenant de Microsoft? | TI de la Escuela |
| 2 | ¿Qué dominio fijo se usará y quién lo configura? | La Escuela |
| 3 | ¿Quién atiende las solicitudes de supresión de datos? No habrá botón en la app y se dijo que la Escuela maneja los perfiles, pero la app guarda sus propios datos. El backend ya tiene `DELETE /api/v1/users/me` (anonimiza); se conserva sin exponerlo en la interfaz, como herramienta para atender esas solicitudes | Quien maneje datos en la Escuela |
| 4 | ¿Qué correos son aprobadores de eventos al inicio? | La Escuela |
| 5 | ¿Dónde se aloja el backend exactamente y en qué región, por la transferencia de datos de la Ley 1581? | Equipo y la Escuela |
| 6 | ¿La Escuela aprueba el texto de la pantalla de bienvenida? | La Escuela |
| 7 | ¿Cuándo empieza la aplicación nativa? | Equipo |

## 7. Entra TI: qué hay que pedirles

1. Un registro de aplicación en Microsoft Entra ID, solo para el tenant de la Escuela.
2. La dirección de retorno `https://<dominio>/api/v1/auth/microsoft/callback`, y una de `localhost` para desarrollo.
3. Permisos `openid`, `profile`, `email` y `User.Read`, con consentimiento de administrador si hace falta. La foto pide permiso adicional.
4. El ID de la aplicación, el ID del tenant y un secreto de cliente, con fecha de caducidad anotada.
5. Confirmación de si estudiantes y personal están en tenants distintos.
