# Catálogo de requerimientos de ECI MyCampus

Estado: borrador para revisar con el equipo. Fecha: 01/12/2026.
Reemplaza el alcance «acceso con Microsoft»: ese pasa a ser el módulo ACC, uno de doce.

## Cómo se numeran

`MC-<MÓDULO>-RF-NN` para funcionales y `MC-RNF-NN` para no funcionales. Los ocho requerimientos ya redactados (`MC-RF-01` a `MC-RF-08`) se reubican: del 01 al 05 pasan a `MC-ACC-RF-01` a `MC-ACC-RF-05`; el perfil (`MC-RF-06`) pasa a `MC-USR-RF-01`; la solicitud y aprobación de eventos (`MC-RF-07`) se reparte entre `MC-EVT-RF-02` y `MC-MOD-RF-01`; y la aplicación nativa (`MC-RF-08`) pasa a `MC-ACC-RF-06`.

Columna **Origen**: *Código* = ya existe en el backend o el frontend y se documenta; *Nuevo* = hay que construirlo; *Cambia* = existe pero contradice una decisión tomada.
Columna **Estado**: *Redactado* = ya tiene ficha completa; *Por definir* = falta revisarlo con el equipo.

## Módulos

| Módulo | Nombre | Backend | Frontend |
| --- | --- | --- | --- |
| ACC | Acceso y sesión | `auth` | `/login`, `/bienvenida` |
| USR | Usuarios y perfil | `users` | `/perfil` |
| EVT | Eventos | `events` | `/eventos/[id]` |
| REG | Inscripciones, agenda y favoritos | `registrations` | `/mis-eventos` |
| CHK | Check-in con código QR | `checkin` | — |
| NOT | Notificaciones | `notifications` | — |
| MOD | Moderación | `moderation` | — |
| QA | Preguntas y respuestas de un evento | `qa` | dentro del detalle |
| RAD | Radar de actividad | `radar`, `events/radar` | `/` |
| MAP | Mapa y navegación del campus | `navigation`, `radar/map` | `/mapa` |
| CAT | Catálogo del campus y carreras | `campus` | `/carreras` |
| ADM | Administración, analítica y auditoría | `analytics`, `audit`, `users/admin` | — |

## ACC — Acceso y sesión

| Código | Requerimiento | Origen | Estado |
| --- | --- | --- | --- |
| MC-ACC-RF-01 | Iniciar sesión con Microsoft | Nuevo | Redactado |
| MC-ACC-RF-02 | Primer ingreso y aceptación de datos | Nuevo | Redactado |
| MC-ACC-RF-03 | Sesión de 7 días y cierre de sesión | Cambia | Redactado |
| MC-ACC-RF-04 | Entrar como invitado y portada del campus | Nuevo | Redactado |
| MC-ACC-RF-05 | Eventos exclusivos de la comunidad | Cambia | Redactado |
| MC-ACC-RF-06 | Acceso con Microsoft desde la aplicación nativa (fase 2) | Nuevo | Redactado |
| MC-ACC-RF-07 | Retiro del registro y del login con contraseña | Cambia | Por definir |

Pregunta: `register`, `login`, recuperación de contraseña y verificación de correo existen hoy. Con solo Microsoft dejan de tener sentido; ¿se apagan en producción o se eliminan del código?

## USR — Usuarios y perfil

| Código | Requerimiento | Origen | Estado |
| --- | --- | --- | --- |
| MC-USR-RF-01 | Perfil: foto, carrera y semestre | Código + Nuevo | Redactado |
| MC-USR-RF-02 | Descargar mis datos (`GET /users/me/data`) | Código | Por definir |
| MC-USR-RF-03 | Cambio de contraseña (`PATCH /users/me/password`) | Cambia | Por definir |
| MC-USR-RF-04 | Supresión de datos (`DELETE /users/me`, sin botón) | Código | Por definir |
| MC-USR-RF-05 | Intereses y preferencias del perfil | Código | Por definir |

Pregunta: ¿se muestra «Descargar mis datos» en el perfil? Ayuda a cumplir la Ley 1581.

## EVT — Eventos

| Código | Requerimiento | Origen | Estado |
| --- | --- | --- | --- |
| MC-EVT-RF-01 | Consultar el detalle de un evento | Código | Por definir |
| MC-EVT-RF-02 | Solicitar la creación de un evento | Código | Redactado (como MC-RF-07) |
| MC-EVT-RF-03 | Editar un evento propio | Código | Por definir |
| MC-EVT-RF-04 | Ampliar, cancelar, reubicar y duplicar un evento | Código | Por definir |
| MC-EVT-RF-05 | Validar el afiche (`POST /events/validate-poster`) | Código | Por definir |
| MC-EVT-RF-06 | Mis eventos como organizador | Código | Por definir |
| MC-EVT-RF-07 | Agregar al calendario (`.ics`) y compartir (`opengraph`) | Código | Por definir |
| MC-EVT-RF-08 | Reportar un evento | Código | Por definir |
| MC-EVT-RF-09 | Estados y tipos de acceso del evento | Cambia | Por definir |

Preguntas:
- ¿Quién puede organizar un evento: solo estudiantes que lo solicitan y personal que lo aprueba, o también personal directamente?
- Estados que existen: borrador, pendiente de aprobación, publicado, rechazado, cancelado, archivado y reubicación logística pendiente. ¿Todos se usan?
- `EXCLUSIVO_FACULTAD` contradice «toda la comunidad ve todos los eventos»: ¿se elimina o solo limita quién puede inscribirse?
- ¿Qué valida exactamente el afiche?

## REG — Inscripciones, agenda y favoritos

| Código | Requerimiento | Origen | Estado |
| --- | --- | --- | --- |
| MC-REG-RF-01 | Inscribirse a un evento | Código | Por definir |
| MC-REG-RF-02 | Cancelar mi inscripción | Código | Por definir |
| MC-REG-RF-03 | Mi agenda (itinerario) | Código | Por definir |
| MC-REG-RF-04 | Favoritos | Código | Por definir |
| MC-REG-RF-05 | Lista de asistentes y su exportación | Código | Por definir |
| MC-REG-RF-06 | Cupos y lista de espera | Nuevo | Por definir |

Preguntas: ¿los eventos tienen cupo? ¿Quién ve la lista de asistentes y qué datos de ellos? ¿Hay lista de espera?

## CHK — Check-in con código QR

| Código | Requerimiento | Origen | Estado |
| --- | --- | --- | --- |
| MC-CHK-RF-01 | Credencial QR de una inscripción | Código | Por definir |
| MC-CHK-RF-02 | Escanear y registrar la asistencia | Código | Por definir |

Preguntas: ¿quién escanea (organizador, personal)? ¿La credencial caduca? ¿Funciona sin conexión?

## NOT — Notificaciones

| Código | Requerimiento | Origen | Estado |
| --- | --- | --- | --- |
| MC-NOT-RF-01 | Bandeja de notificaciones y marcar como leídas | Código | Por definir |
| MC-NOT-RF-02 | Avisos de cambios en un evento (cancelación, reubicación) | Código | Por definir |
| MC-NOT-RF-03 | Correo de confirmación de inscripción (Resend) | Código, apagado | Por definir |
| MC-NOT-RF-04 | Notificaciones en tiempo real | Nuevo | Por definir |

Preguntas: ¿se activa el correo? ¿Hay avisos push o solo bandeja dentro de la aplicación? ¿Aviso al solicitante cuando se aprueba o rechaza su evento?

## MOD — Moderación

| Código | Requerimiento | Origen | Estado |
| --- | --- | --- | --- |
| MC-MOD-RF-01 | Revisar y aprobar o rechazar propuestas de eventos | Código | Redactado (como MC-RF-07) |
| MC-MOD-RF-02 | Atender reportes de eventos | Código | Por definir |
| MC-MOD-RF-03 | Resumen de moderación | Código | Por definir |

Pregunta: hoy moderan los roles MODERADOR y ADMIN; la decisión es que apruebe la lista de correos. ¿La lista también atiende reportes?

## QA — Preguntas y respuestas

| Código | Requerimiento | Origen | Estado |
| --- | --- | --- | --- |
| MC-QA-RF-01 | Preguntar en un evento | Código | Por definir |
| MC-QA-RF-02 | Responder una pregunta | Código | Por definir |

Preguntas: ¿pueden preguntar todos los de la comunidad? ¿Quién responde? ¿Se modera el contenido?

## RAD — Radar de actividad

| Código | Requerimiento | Origen | Estado |
| --- | --- | --- | --- |
| MC-RAD-RF-01 | Radar de eventos agrupado por momento (ahora, hoy, próximos) | Código | Por definir |
| MC-RAD-RF-02 | Eventos destacados | Código | Por definir |
| MC-RAD-RF-03 | Actualización cada 30 s mientras la pestaña está visible | Código | Por definir |
| MC-RAD-RF-04 | Filtros por categoría y búsqueda | Nuevo | Por definir |

Preguntas: ¿cómo se elige un evento destacado? ¿Hacen falta filtros y búsqueda?

## MAP — Mapa y navegación del campus

| Código | Requerimiento | Origen | Estado |
| --- | --- | --- | --- |
| MC-MAP-RF-01 | Mapa del campus con edificios y eventos activos | Código | Por definir |
| MC-MAP-RF-02 | Ruta a pie hacia un edificio o evento | Código | Por definir |
| MC-MAP-RF-03 | Aceptación previa para cargar Mapbox | Código | Por definir |
| MC-MAP-RF-04 | Lugares y servicios del campus | Código | Por definir |

Preguntas: ¿la ruta es solo dentro del campus? ¿Hay accesibilidad (rutas sin escaleras)? ¿Mapa para el invitado: con edificios, pero sin eventos?

## CAT — Catálogo y carreras

| Código | Requerimiento | Origen | Estado |
| --- | --- | --- | --- |
| MC-CAT-RF-01 | Conoce nuestras carreras (13 programas) | Código | Por definir |
| MC-CAT-RF-02 | Facultades y programas | Código | Por definir |
| MC-CAT-RF-03 | Instalaciones deportivas y servicios | Código | Por definir |

Preguntas: ¿quién mantiene el catálogo de carreras y cómo se actualiza? ¿Los enlaces a la página de la Escuela son definitivos?

## ADM — Administración, analítica y auditoría

| Código | Requerimiento | Origen | Estado |
| --- | --- | --- | --- |
| MC-ADM-RF-01 | Administración de usuarios (consultar, activar y desactivar) | Código | Por definir |
| MC-ADM-RF-02 | Listas de permisos: publicadores, aprobadores y administradores (reemplaza el cambio de rol desde la app) | Nuevo | Redactado |
| MC-ADM-RF-03 | Tablero de analítica | Código | Por definir |
| MC-ADM-RF-04 | Consulta de la auditoría | Código | Por definir |

Preguntas: ¿existe una pantalla de administración en el frontend o solo la API? ¿Quién la usa? Las rutas de cambio de rol contradicen «nadie se vuelve administrador».

## Requerimientos no funcionales

| Código | Requerimiento | Estado |
| --- | --- | --- |
| MC-RNF-01 | Seguridad del flujo de autenticación | Redactado |
| MC-RNF-02 | Privacidad y protección de datos personales | Redactado |
| MC-RNF-03 | Despliegue, disponibilidad y escala | Redactado |
| MC-RNF-04 | Seguridad de la API: límite de intentos, autorización, validación | Por definir |
| MC-RNF-05 | Rendimiento y caché | Por definir |
| MC-RNF-06 | Monitoreo y registros | Por definir |
| MC-RNF-07 | Accesibilidad y adaptación a móvil | Por definir |
| MC-RNF-08 | Identidad visual (Manchas, modo oscuro, marca) | Por definir |
| MC-RNF-09 | Calidad: pruebas, integración continua y control de versiones | Por definir |
| MC-RNF-10 | Idioma, formato de fechas y zona horaria de Colombia | Por definir |

## Decisiones de la revisión (grupo 1: eventos, inscripciones y moderación)

Tomadas con el equipo el 01/12/2026. Cada una alimenta las fichas de EVT, REG, MOD y NOT.

| # | Tema | Decisión |
| --- | --- | --- |
| D-01 | Publicar eventos | Los estudiantes piden y un aprobador decide. El personal autorizado (lista de aprobadores) publica directo, sin que otra persona lo apruebe |
| D-02 | EXCLUSIVO_FACULTAD | Todos ven el evento en el radar; solo estudiantes de esa facultad pueden inscribirse. Requiere conocer la facultad de cada persona (hoy la elige ella misma, sin verificar) |
| D-03 | Cambios después de publicar | Solo fecha, hora o lugar vuelven a aprobación; descripción, afiche y etiquetas se editan libres. Mover el evento avisa a los inscritos |
| D-04 | Pagos | La aplicación solo informa el precio y las instrucciones de pago; el pago ocurre fuera |
| D-05 | Cupo agotado | La inscripción se bloquea con aviso de cupos agotados. Sin lista de espera |
| D-06 | Cancelar inscripción | Hasta que empieza el evento |
| D-07 | Lista de asistentes | La ve y exporta el organizador del evento, con nombre y correo. Al inscribirse se avisa a la persona que el organizador verá esos datos |
| D-08 | Reportes de eventos | Los atiende la misma lista de aprobadores |
| D-09 | Compartir un evento | Sin sesión, el enlace lleva a una pantalla de acceso, sin detalles del evento y con vista previa genérica |
| D-10 | Rechazo de una solicitud | Motivo obligatorio, aviso en la aplicación y el estudiante corrige y reenvía el mismo evento |
| D-11 | Cancelación de un evento | Sale del radar, queda como cancelado en la agenda de los inscritos y se les avisa con el motivo |
| D-12 | Recordatorios | Aviso en la aplicación y también por correo |

### Consecuencias que hay que atender

- **D-12 activa el correo.** Resend estaba apagado y solo enviaba la confirmación de inscripción. Ahora también enviaría recordatorios, así que hace falta: dominio remitente verificado (SPF y DKIM), clave de Resend como secreto, hora de Colombia en el cuerpo del correo (hoy sale en ISO UTC), Resend en `/privacidad` como tercero que recibe el correo y el nombre, un límite de envíos y la fecha de cada recordatorio planificada para no repetirse. El costo de Resend entra al plano.
- **D-02 depende de la carrera/facultad.** Como la persona la elige sola y no se verifica, la restricción es una intención de la Escuela y no una barrera real. Si importa, hay que obtener la facultad de una fuente verificada.
- **D-07 exige un aviso de datos** en la inscripción y una mención en `/privacidad`.
- **D-09 cambia las rutas públicas:** `opengraph` y el calendario `.ics` de un evento dejan de ser públicos o dejan de traer datos del evento.
- **D-01 y D-08 comparten lista.** Una sola lista de correos aprobadores resuelve publicar, aprobar solicitudes y atender reportes.

## Decisiones de la revisión (grupo 2: radar, mapa y carreras)

Tomadas con el equipo el 01/12/2026. Alimentan las fichas de RAD, MAP y CAT.

| # | Tema | Decisión |
| --- | --- | --- |
| D-13 | Eventos destacados | Los marcan los aprobadores, al aprobar o después. El organizador puede pedirlo pero no lo marca |
| D-14 | Filtros del radar | Filtro por categoría y búsqueda por texto (título o etiqueta) |
| D-15 | Mapa del invitado | Edificios, lugares y servicios, sin eventos. Los puntos de eventos solo aparecen con sesión |
| D-16 | Rutas | Ruta a pie más corta, con interruptor «ruta accesible» (el backend ya soporta `accessibleOnly`) |
| D-17 | Mapa base | Mapbox con los edificios georreferenciados. El plano SVG queda como apoyo o se retira |
| D-18 | Ubicación del dispositivo | Solo si la persona lo permite, para marcar el punto de partida de «cómo llegar». No se guarda ni se envía al backend; si la niega, elige el punto a mano |
| D-19 | Catálogo de carreras | Vive en el código del frontend (13 programas) con enlace a la página de la Escuela; cambiarlo exige una publicación |
| D-20 | Instalaciones y servicios | Entran al piloto como capas del mapa y fichas de consulta, visibles también para el invitado |

### Consecuencias que hay que atender

- **D-15 y D-20 pueden filtrarse por la API.** Hoy las rutas de radar y de pines del mapa devuelven eventos junto con los edificios. Para el invitado hay que separar los edificios, lugares y servicios (públicos) de los eventos (con sesión), y probarlo.
- **D-18 pide permiso al navegador** y la página `/privacidad` debe decir que la ubicación se usa solo en el dispositivo.
- **D-19 deja el catálogo duplicado:** el backend también tiene facultades y programas (`campus/programs`) y el frontend tiene su propia lista. Hay que decidir cuál es la fuente de la facultad para D-02 y para el perfil; hoy no coinciden.
- **D-17 mantiene a Mapbox como tercero.** Sigue aplicando la aceptación previa y la mención en `/privacidad`; el token público debe estar restringido por URL.
- **D-14 necesita búsqueda en el backend** (hoy el radar filtra por destacados, no por texto ni categoría desde la interfaz).

## Decisiones de la revisión (grupo 3: check-in, notificaciones y preguntas)

Tomadas con el equipo el 01/12/2026. Alimentan las fichas de CHK, NOT y QA.

| # | Tema | Decisión |
| --- | --- | --- |
| D-21 | Quién escanea el QR | El organizador del evento y los aprobadores. Se eligió primero «cualquier persona» y se corrigió al explicar el riesgo de falsear asistencias |
| D-22 | Escaneo sin conexión | No; requiere conexión. Fase posterior. La credencial sigue venciendo 4 horas después de terminar el evento |
| D-23 | Preguntas y respuestas | Pregunta toda la comunidad, responde el organizador y todos leen. El organizador y los aprobadores pueden ocultar preguntas inapropiadas |
| D-24 | Umbral de reportes | Al acumular varios reportes solo se avisa a los aprobadores; el evento no se oculta solo |
| D-25 | Llegada de notificaciones | Tiempo real con conexión permanente |
| D-26 | Preferencias de correo | La persona puede apagar los recordatorios por correo desde su perfil. Siguen los avisos de la app y los correos esenciales (confirmación y cancelación) |

### Consecuencias que hay que atender

- **D-25 es lo más costoso de este grupo.** Una conexión permanente (SSE o WebSocket) no pasa bien por el reenvío de `/api/v1/*` de Vercel, que tiene límites de duración, y si el navegador se conecta directo al backend se pierde el mismo origen de la cookie de sesión. Hay que decidir: conexión directa al backend con token en lugar de cookie, o un servicio aparte. Además las notificaciones hoy son eventos en memoria: con varias réplicas hace falta un mecanismo compartido (Redis o LISTEN/NOTIFY de Postgres). Alternativa simple si pesa: sondeo cada 30 s como el radar.
- **D-21 pide reforzar la credencial:** el QR debe ligarse al evento y a la persona, y el escaneo registra quién validó, para que la auditoría sirva.
- **D-23 necesita moderar contenido:** hace falta la acción «ocultar» y una regla para preguntas ofensivas; hoy el módulo solo permite preguntar y responder.
- **D-26 agrega un campo de preferencias al perfil** y una excepción a los correos esenciales. Se refleja en `/privacidad`.

## Decisiones de la revisión (grupo 4: usuarios y administración)

Tomadas con el equipo el 01/12/2026. Alimentan las fichas de USR y ADM, y precisan D-01 y D-08.

| # | Tema | Decisión |
| --- | --- | --- |
| D-27 | Roles finales | Cuatro: comunidad (estudiantes y demás; pueden solicitar eventos), profesores y administrativos con permiso de publicar, aprobadores y administrador. Entrenador y moderador se retiran; invitado deja de ser un rol porque es no tener sesión |
| D-28 | Quién tiene cada permiso | Tres listas de correos definidas por la Escuela: publicadores, aprobadores y administradores. Se recalculan en cada ingreso y una persona puede estar en varias |
| D-29 | Administrador | Entra con Microsoft; su correo va en la lista de administradores. No hay contraseña local |
| D-30 | Analítica | La ven aprobadores y administrador, solo con cifras agregadas, sin nombres ni correos |
| D-31 | Pantallas de gestión del piloto | Bandeja del aprobador (solicitudes y reportes), mis eventos del organizador, tablero de analítica y gestión de usuarios (activar y desactivar) |
| D-32 | Descargar mis datos | Botón en el perfil (el backend ya lo tiene) |
| D-33 | Auditoría | Se conserva 6 meses |
| D-34 | Login con contraseña | Supuesto, sin consultar: registro, login, recuperación de contraseña y verificación de correo se apagan en producción y se retiran del código cuando Microsoft esté verificado |

### Cómo queda D-01 y D-08 con estos roles

- **Publicar directo:** los publicadores y también los aprobadores.
- **Aprobar solicitudes y atender reportes:** solo los aprobadores.
- **Solicitar un evento:** cualquier persona de la comunidad con sesión.
- **Administrar usuarios y ver la analítica:** administradores (la analítica, también aprobadores).

### Consecuencias que hay que atender

- **Las rutas que cambian roles se eliminan** (`PATCH /users/admin/:id/role` y `/organizer`): los permisos salen de las tres listas, no de la base.
- **Hay que migrar los roles existentes** a los cuatro nuevos sin perder a nadie, y decidir qué pasa con quien hoy es entrenador o moderador.
- **D-31 es mucho frontend nuevo:** hoy no existen la bandeja del aprobador, el tablero ni la gestión de usuarios. Es la parte más grande del piloto y conviene partirla en historias separadas en Jira.
- **D-33 exige una tarea de purga** de la auditoría a los 6 meses y mencionarlo en `/privacidad`.
- **D-30:** hay que comprobar que el tablero actual no devuelva datos personales.
- **D-29 y D-34:** hasta que Microsoft funcione de punta a punta, el seed y el login local siguen siendo la única forma de entrar; no se apagan antes.

## Decisiones de la revisión (grupo 5: requerimientos no funcionales)

Tomadas con el equipo el 01/12/2026. Alimentan MC-RNF-03 a MC-RNF-10.

| # | Tema | Decisión |
| --- | --- | --- |
| D-35 | Disponibilidad | 99 % al mes durante el piloto, con ventanas de mantenimiento avisadas |
| D-36 | Velocidad | La pantalla principal visible en menos de 2,5 s en un celular con 4G (LCP) |
| D-37 | Accesibilidad | WCAG 2.1 nivel AA: contraste, teclado, lectores de pantalla y movimiento reducido |
| D-38 | Idioma y zona horaria | Solo español de Colombia, hora de Bogotá (America/Bogota, UTC-5, sin horario de verano) |
| D-39 | Soporte | Últimas 2 versiones de Chrome, Edge, Safari y Firefox; iOS y Android |
| D-40 | Monitoreo | Application Insights con alertas por correo al equipo (errores, latencia, base de datos, exceso de 429) y tope de ingesta |
| D-41 | Respaldos | Copia diaria con 7 días de retención y prueba de restauración cada trimestre |
| D-42 | Calidad | CI obligatorio (tipos, lint y pruebas) y revisión de otra persona antes de unir a develop |

### Supuestos que no se consultaron

- **Seguridad de la API (MC-RNF-04):** límite de intentos en acceso, refresh e inscripciones; validación de entrada en todas las rutas; comprobación de propiedad en cada recurso; cabeceras de seguridad; sin source maps en producción. Viene de los consejos revisados y del hallazgo H-02.
- **Rendimiento y caché (MC-RNF-05):** ETag y Cache-Control en catálogo y radar; assets estáticos inmutables; nada de datos personales en caché compartida; sondeo del radar solo con la pestaña visible.
- **Identidad visual (MC-RNF-08):** modo oscuro primero, rojo de interfaz #A51D24, logotipo «ECI MyCampus» en Sora, mascota Manchas con voz en primera persona y movimiento reducido respetado.

### Consecuencias que hay que atender

- **D-35 y D-41 se cumplen con costo:** 99 % pide una sola réplica sana y sondas de salud; los respaldos y su prueba trimestral necesitan un responsable.
- **D-36** limita el peso de la portada del invitado y de las animaciones del radar y de «carreras»; hay que medirlo en un celular real.
- **D-37 exige una revisión de accesibilidad** de las pantallas actuales (la rueda de carreras, el radar, el mapa) y no solo de las nuevas.
- **D-40 agrega un tercero** de monitoreo (Application Insights, de Microsoft) que debe citarse en `/privacidad` y evitar datos personales en los registros.

## Orden sugerido de revisión

1. EVT, MOD y REG, porque el acceso ya depende de ellos (aprobación, inscripción, 401 sin sesión).
2. RAD, MAP y CAT, que son lo que ve el invitado y la comunidad al abrir la aplicación.
3. CHK, NOT y QA.
4. USR y ADM.
5. Los no funcionales restantes.
