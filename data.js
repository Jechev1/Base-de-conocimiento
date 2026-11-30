// Contenido de la base de conocimiento de e Viajes.
// Nivel "Usuario" = pasajeros y conductores. Nivel "Soporte" = equipo de e Viajes (panel).
// El nivel técnico/desarrollo no se publica aquí: este sitio es público.
window.KB = {
  meta: { version: '1.0', created: '2026-11-30', updated: '2026-11-30', owner: 'Soporte e Viajes', status: 'Publicado' },

  categories: [
    { id: 'app', name: 'Aplicación móvil', icon: 'phone', desc: 'Registro, inicio de sesión, perfil, viajes, envíos y pagos' },
    { id: 'ops', name: 'Operación', icon: 'car', desc: 'Conductores, vehículos, ofertas y finalización de viajes' },
    { id: 'sec', name: 'Seguridad', icon: 'lock', desc: 'SOS, contraseñas, sesiones y protección de la cuenta' },
    { id: 'tec', name: 'Problemas técnicos', icon: 'gear', desc: 'Conexión, ubicación, notificaciones y sincronización' },
    { id: 'web', name: 'Plataforma web', icon: 'monitor', desc: 'Panel de administración para el equipo de soporte', level: 'Soporte' },
    { id: 'faq', name: 'Preguntas frecuentes', icon: 'help', desc: 'Las dudas más comunes sobre e Viajes' }
  ],

  featured: ['KB-APP-004', 'KB-APP-015', 'KB-TEC-001', 'KB-APP-009', 'KB-TEC-002', 'KB-APP-005'],

  articles: [
    // ───────────── Aplicación móvil ─────────────
    {
      id: 'KB-APP-001', cat: 'app', sub: 'Registro', level: 'Usuario', module: 'App móvil · Registro de pasajero', priority: 'Alta',
      title: 'No puedo crear mi cuenta de pasajero',
      tags: 'registrarme crear cuenta alta nuevo usuario pasajero',
      desc: 'El usuario no logra completar el registro como pasajero en la app.',
      prev: ['Aparece «Por favor, completa todos los campos de texto.» o «Las contraseñas no coinciden.»', 'Aparece «Debes subir la foto de tu rostro.» o «Debes subir la foto de tu documento.»', 'Aparece «Ocurrió un error inesperado durante el registro.»'],
      steps: ['En la pantalla de inicio toca «Crear cuenta» y elige «Quiero viajar».', 'Completa nombre, apellido, correo, celular y contraseña. Escribe la misma contraseña en «Repetir contraseña».', 'En «Verificación de identidad» sube la foto de tu documento y la foto de tu rostro con la cámara o la galería. Si ves «Permiso denegado», permite a e Viajes usar la cámara y las fotos en los ajustes del teléfono.', 'Toca «Continuar» y escribe el código de 6 dígitos que llega a tu correo.', 'Si aparece «Ocurrió un error inesperado durante el registro.», revisa tu conexión y vuelve a intentarlo. Si continúa, repórtalo con la hora del intento.'],
      evidence: ['Captura del mensaje de error', 'Hora aproximada del intento', 'Correo con el que intentaste registrarte (nunca la contraseña)'],
      related: ['KB-APP-003', 'KB-APP-005']
    },
    {
      id: 'KB-APP-002', cat: 'app', sub: 'Registro', level: 'Usuario', module: 'App móvil · Registro de conductor', priority: 'Media', faq: true,
      title: '¿Cómo me registro como conductor?',
      tags: 'registrar conductor chofer manejar conducir alta documentos licencia vehiculo',
      desc: 'Pasos para crear una cuenta de conductor y qué documentos se necesitan.',
      prev: ['Quieres empezar a conducir con e Viajes', 'Aparece «Completa todos los datos del vehículo.» o «Faltan fotografías por subir.»'],
      steps: ['En la pantalla de inicio toca «Crear cuenta» y elige «Quiero conducir».', 'Completa «Datos personales», «Datos de acceso» y «Datos del vehículo»: tipo (Auto o Moto), placa, marca, modelo, color y año.', 'Sube las 7 fotos obligatorias: tu rostro, documento de identidad (frente y reverso), licencia de conducir (frente y reverso) y vehículo (vista frontal y lateral).', 'Toca «Registrarse como conductor», espera a que terminen de subir los datos y las fotos, y verifica tu correo con el código de 6 dígitos.', 'Administración revisa tus documentos y asigna la categoría de tu vehículo. El aviso «Documentación en revisión» del perfil aparece siempre y no indica el estado real: para conocerlo, crea un ticket desde «Ayuda».'],
      evidence: ['Captura del mensaje de error', 'Placa del vehículo'],
      related: ['KB-APP-005', 'KB-OPS-004', 'KB-APP-003']
    },
    {
      id: 'KB-APP-003', cat: 'app', sub: 'Registro', level: 'Usuario', module: 'App móvil · Verificación de correo', priority: 'Alta',
      title: 'No me llega el código de verificación',
      tags: 'codigo otp verificacion correo email seis digitos verificar reenviar',
      desc: 'El código de 6 dígitos para verificar el correo no llega o no es aceptado.',
      prev: ['La pantalla de verificación espera un código que no llegó', 'Aparece un error al tocar «Verificar»', 'Aparece «Cuenta creada, pero hubo un problema al enviar el código» (pasajero) o «Cuenta creada, pero hubo un error al enviar el correo...» (conductor)'],
      steps: ['El código es de 6 dígitos y llega solo al correo con el que te registraste. El teléfono no se verifica.', 'Revisa la bandeja de entrada, spam y promociones. Busca el correo más reciente.', 'Si no llega, pide uno nuevo cuando termine la cuenta regresiva de 60 segundos («Reenviar código» para pasajeros; el conductor ve «Esperar Ns para reenviar» hasta que se habilita).', 'Si el código no es aceptado después de varios intentos, solicita uno nuevo antes de volver a intentarlo.', 'Si viste que la cuenta se creó pero hubo un problema al enviar el código o el correo, la cuenta sí existe: reenvía el código y, si no llega, repórtalo indicando el correo.'],
      evidence: ['Correo usado en el registro', 'Hora aproximada del envío', 'Captura de la pantalla de verificación'],
      related: ['KB-APP-001', 'KB-APP-004']
    },
    {
      id: 'KB-APP-004', cat: 'app', sub: 'Recuperación de contraseña', level: 'Usuario', module: 'App móvil · Cuenta', priority: 'Alta', faq: true,
      title: '¿Cómo recupero mi contraseña?',
      tags: 'contrasena clave password olvide recuperar restablecer cambiar',
      desc: 'El usuario no puede entrar a su cuenta porque olvidó su contraseña.',
      prev: ['No recuerdas tu contraseña', 'Aparece «No pudimos iniciar sesión» aunque el correo es correcto'],
      steps: ['En la pantalla de inicio de sesión toca «Olvidé mi contraseña».', 'Escribe el correo con el que te registraste y toca «Enviar código».', 'Revisa tu correo (también spam), escribe el código de 6 dígitos y toca «Verificar código». Si ves «Código incorrecto o expirado.», solicita otro.', 'Escribe tu nueva contraseña, confírmala y toca «Guardar contraseña». Elige una que no hayas usado antes.', 'Cuando veas «Todo listo», toca «Iniciar sesión». Si ya tienes la sesión abierta, también puedes cambiarla desde tu perfil en «Cambiar clave»: recibirás un código de 6 dígitos en tu correo para confirmar el cambio.'],
      evidence: ['Correo de la cuenta', 'Captura del mensaje de error'],
      related: ['KB-APP-006', 'KB-APP-003', 'KB-SEC-003']
    },
    {
      id: 'KB-APP-005', cat: 'app', sub: 'Registro', level: 'Usuario', module: 'App móvil · Verificación de identidad', priority: 'Media', faq: true,
      title: 'Error al subir la foto de rostro o de documentos',
      tags: 'face id faceid selfie foto rostro cara documento camara galeria permiso identidad',
      desc: 'e Viajes no usa Face ID: la identidad se verifica con una foto del rostro y de los documentos. Este artículo cubre los errores al tomarlas o subirlas.',
      prev: ['Aparece «Permiso denegado» o «Necesitamos acceso a tu cámara para tomar la foto.»', 'Aparece «Faltan fotografías por subir...» o «Debes subir la foto de tu rostro.»', 'En el perfil aparece «No pudimos subir la foto. Revisa tu conexión e inténtalo de nuevo.»'],
      steps: ['Si ves «Permiso denegado», abre los ajustes del teléfono, permite a e Viajes usar la cámara y las fotos, y vuelve a intentarlo.', 'Toma la foto con buena luz, sin reflejos y con el documento completo dentro del encuadre.', 'Antes de enviar, revisa que cada recuadro del formulario muestre su foto. Si falta alguna verás «Faltan fotografías por subir» (conductor) o «Debes subir la foto de tu rostro.» / «Debes subir la foto de tu documento.» (pasajero).', 'Si la subida falla, cambia a una red estable y vuelve a enviar.', 'Si el error continúa, repórtalo con una captura del mensaje y el modelo de tu teléfono.'],
      evidence: ['Captura del mensaje de error', 'Modelo del teléfono'],
      related: ['KB-APP-001', 'KB-APP-002', 'KB-APP-007']
    },
    {
      id: 'KB-APP-006', cat: 'app', sub: 'Inicio de sesión', level: 'Usuario', module: 'App móvil · Inicio de sesión', priority: 'Alta',
      title: 'No puedo iniciar sesión',
      tags: 'entrar login acceso iniciar sesion no puedo ingresar',
      desc: 'El usuario no logra entrar a la app con su correo y contraseña.',
      prev: ['Aparece «No pudimos iniciar sesión»', 'Aparece «Ingresa un correo válido» o «Ingresa tu contraseña»', 'Aparece «Acceso no disponible»', 'Aparece «Hubo un problema al conectar con el servidor.»'],
      steps: ['Revisa que el correo sea el de tu cuenta y escribe de nuevo la contraseña, cuidando mayúsculas y la distribución del teclado.', 'Si no recuerdas la contraseña, recupérala con «Olvidé mi contraseña».', 'Si ves «Hubo un problema al conectar con el servidor.» o «Sin conexión...», revisa tu internet e inténtalo en unos minutos.', '«Acceso no disponible» significa que la cuenta es de administrador. La app es solo para pasajeros y conductores; los administradores usan el panel web.', 'Si tu cuenta fue suspendida no podrás entrar. Comunícate con soporte de e Viajes para que revisen el estado de tu cuenta.'],
      evidence: ['Captura del mensaje exacto', 'Hora del intento'],
      related: ['KB-APP-004', 'KB-SEC-002']
    },
    {
      id: 'KB-APP-007', cat: 'app', sub: 'Perfil', level: 'Usuario', module: 'App móvil · Perfil', priority: 'Baja',
      title: 'No puedo actualizar mi perfil o mi foto',
      tags: 'perfil editar nombre telefono foto cambiar correo datos',
      desc: 'El usuario quiere cambiar su nombre, teléfono, foto o correo.',
      prev: ['Aparece «El nombre debe tener al menos 2 caracteres.»', 'Aparece «Ingresa un teléfono válido (solo números, entre 8 y 20 caracteres).»', 'Aparece «No pudimos subir la foto...»'],
      steps: ['Abre tu perfil y toca «Editar perfil» (pasajero) o el ícono de lápiz junto a «Mi perfil» (conductor).', 'Puedes cambiar «Nombre completo», «Teléfono» y la foto con «Cambiar foto» («Tomar foto» o «Elegir de la galería»).', 'El teléfono debe tener solo números, entre 8 y 20 caracteres.', 'El correo no se puede cambiar desde la app. Si necesitas cambiarlo, repórtalo.', 'Toca «Guardar cambios». Si la foto no sube, revisa tu conexión e inténtalo de nuevo.'],
      evidence: ['Captura del mensaje de error'],
      related: ['KB-APP-005']
    },
    {
      id: 'KB-APP-008', cat: 'app', sub: 'Viajes', level: 'Usuario', module: 'App móvil · Solicitud de viaje', priority: 'Media', faq: true,
      title: '¿Cómo pido un viaje?',
      tags: 'pedir reservar reserva solicitar viaje taxi auto moto categoria tarifa precio destino',
      desc: 'Pasos para solicitar un viaje desde la app de pasajero.',
      prev: ['Quieres pedir tu primer viaje', 'No sabes qué categoría elegir'],
      steps: ['En el mapa toca «¿A dónde vas?». El origen es «Mi ubicación actual»; puedes cambiarlo en «Punto de partida».', 'Elige el destino de la lista de resultados.', 'En «Elige tu viaje» compara las categorías disponibles: Económico (hasta 4 pasajeros), Moto (1 pasajero), Confort, XL (hasta 6 pasajeros) o Paquetería. Cada una muestra precio y hora estimada.', 'El pago es en efectivo; «Tarjeta» aparece como «Próximamente». Selecciona la categoría y toca el botón «Elegir» con su nombre, por ejemplo «Elegir Económico».', 'Mientras ves «Buscando conductor», mantén la app abierta: no hay notificaciones push y los avisos solo se ven dentro de la app.'],
      evidence: [],
      related: ['KB-APP-009', 'KB-APP-010', 'KB-APP-012']
    },
    {
      id: 'KB-APP-009', cat: 'app', sub: 'Viajes', level: 'Usuario', module: 'App móvil · Solicitud de viaje', priority: 'Alta', faq: true,
      title: '¿Por qué no puedo pedir un viaje?',
      tags: 'no puedo pedir reservar reserva cotizar tarifa sin conductores zona servicio error viaje activo',
      desc: 'La solicitud de viaje no se puede completar o termina sin conductor.',
      prev: ['Aparece «Selecciona el origen y el destino para continuar.» o «El origen y el destino no pueden ser el mismo lugar.»', 'Aparece «No se pudo cotizar el viaje.»', 'Aparece «No encontramos conductores disponibles. Intenta de nuevo.»', 'Aparece «Este servicio todavía no está disponible.»'],
      steps: ['Elige un origen y un destino distintos desde el buscador.', 'Si ves «No se pudo cotizar el viaje.» o un aviso de zona, confirma que ambos puntos estén dentro de la zona de servicio.', 'Si ya tienes un viaje activo, la app lo retoma en lugar de crear otro. Termínalo o cancélalo antes de pedir uno nuevo.', '«No encontramos conductores disponibles...» significa que nadie aceptó en el tiempo configurado. Inténtalo de nuevo o prueba otra categoría.', 'Si ves «Sin conexión...» o «Tuvimos un problema. Inténtalo en unos minutos.», revisa tu internet y vuelve a intentarlo más tarde.'],
      evidence: ['Captura del mensaje', 'Origen, destino y hora del intento'],
      related: ['KB-APP-008', 'KB-TEC-001', 'KB-TEC-004']
    },
    {
      id: 'KB-APP-010', cat: 'app', sub: 'Viajes', level: 'Usuario', module: 'App móvil · Seguimiento de viaje', priority: 'Media',
      title: '¿Cómo cancelo un viaje?',
      tags: 'cancelar cancelacion anular viaje solicitud cargo retencion',
      desc: 'Cuándo y cómo puede cancelar un viaje el pasajero.',
      prev: ['Quieres cancelar una solicitud o un viaje', 'Aparece «No se pudo cancelar»'],
      steps: ['Mientras se busca conductor, toca «Cancelar solicitud».', 'Con conductor asignado y antes de iniciar, toca «Cancelar viaje» y confirma con «Sí, cancelar».', 'Una vez iniciado el viaje ya no se puede cancelar desde la app. Si estás en riesgo, usa «SOS».', 'Según la configuración del servicio, cancelar con conductor asignado puede no estar permitido o generar una retención. Si ves «No se pudo cancelar», lee el mensaje que acompaña al aviso.', 'Si el viaje lo cancela administración, verás «El viaje fue cancelado.».'],
      evidence: ['Captura del mensaje', 'Fecha, origen y destino del viaje'],
      related: ['KB-SEC-001', 'KB-APP-012']
    },
    {
      id: 'KB-APP-011', cat: 'app', sub: 'Viajes', level: 'Usuario', module: 'App móvil · Seguimiento de viaje', priority: 'Baja',
      title: 'No puedo cambiar el destino o agregar una parada',
      tags: 'parada destino cambiar agregar ruta stop',
      desc: 'Errores al modificar un viaje en curso.',
      prev: ['Aparece «Esa parada no es válida...» o «Ese destino no es válido...»', 'Aparece «Espera un momento antes de intentarlo de nuevo.»', 'Aparece «Esta función todavía no está disponible. Inténtalo más tarde.»'],
      steps: ['«Cambiar destino» y «Agregar parada» están disponibles desde que el conductor acepta hasta que termina el viaje.', 'Se permiten máximo 2 paradas por viaje, sumando las que agreguen pasajero y conductor.', 'Antes de confirmar verás la diferencia de precio y la nueva tarifa.', 'Una parada debe estar a más de 50 m del punto anterior y un nuevo destino a más de 50 m del origen, siempre dentro de la zona de servicio.', 'Si ves «Espera un momento antes de intentarlo de nuevo.», espera unos segundos. Si la función no está disponible, inténtalo más tarde.'],
      evidence: ['Captura del mensaje', 'Dirección que intentabas agregar'],
      related: ['KB-APP-012']
    },
    {
      id: 'KB-APP-012', cat: 'app', sub: 'Pagos', level: 'Usuario', module: 'App móvil · Pagos', priority: 'Media', faq: true,
      title: '¿Cómo pago mi viaje y dónde veo el recibo?',
      tags: 'pago pagar efectivo tarjeta recibo total cobro precio historial',
      desc: 'Métodos de pago disponibles y cómo leer el recibo de un viaje.',
      prev: ['No sabes cómo pagar', 'Tu recibo dice «Pago pendiente» o «Pago revertido»'],
      steps: ['Por ahora los viajes se pagan solo en efectivo al conductor. Al terminar verás «Paga en efectivo al conductor» con el total.', 'El recibo muestra tarifa base, distancia, tiempo de espera (si aplica), descuento y total. El total también puede incluir tarifa por minuto, tarifa mínima o un ajuste por demanda, clima o evento que no aparecen desglosados.', 'Las paradas y cambios de destino que confirmaste modifican el precio.', '«Pago registrado» indica que el conductor registró el cobro, «Pago pendiente» que aún no se registra y «Pago revertido» que administración anuló ese registro.', 'En tu perfil toca «Historial» para ver «Tus viajes» y filtra por completados, cancelados o últimos 7 o 30 días. Si el recibo no carga, toca «Reintentar».'],
      evidence: [],
      related: ['KB-APP-013', 'KB-APP-011']
    },
    {
      id: 'KB-APP-013', cat: 'app', sub: 'Pagos', level: 'Usuario', module: 'App móvil · Pagos', priority: 'Alta',
      title: 'Me cobraron de más',
      tags: 'cobro cobraron mas caro incorrecto reembolso devolucion dinero precio',
      desc: 'El pasajero considera que el monto pagado no corresponde al viaje.',
      prev: ['Pagaste un monto distinto al «Total» del recibo', 'El precio final es mayor al que viste al pedir el viaje'],
      steps: ['Compara lo que pagaste con el «Total» del recibo del viaje.', 'Revisa si hubo paradas, cambio de destino o tiempo de espera: todos modifican el precio.', 'Si eres pasajero, en el resumen del viaje elige «Problema con el cobro». Se crea un ticket ligado a ese viaje.', 'Indica el monto que pagaste, el que esperabas, la fecha, el origen y el destino.', 'Soporte revisa el caso y te responde en el ticket. Consulta la respuesta en «Ayuda».'],
      evidence: ['Captura del recibo', 'Monto pagado y monto esperado'],
      related: ['KB-APP-012', 'KB-APP-016']
    },
    {
      id: 'KB-APP-014', cat: 'app', sub: 'Envíos', level: 'Usuario', module: 'App móvil · Paquetería', priority: 'Media',
      title: '¿Cómo envío un paquete?',
      tags: 'envio paquete paqueteria mandar enviar destinatario tamano archivos',
      desc: 'Pasos para pedir un envío de paquetería y qué datos se necesitan.',
      prev: ['Aparece «Escribe el nombre de quien recibe.», «Escribe un teléfono válido.» o «Describe brevemente el paquete.»', 'Aparece «Algunos archivos no se guardaron»'],
      steps: ['En «Elige tu viaje» selecciona «Paquetería» y toca «Continuar con el envío».', 'Completa «Datos del envío»: nombre y teléfono de quien recibe, descripción del paquete y tamaño (Chico, Mediano o Grande).', 'Si quieres, adjunta hasta 5 fotos o PDF y toca «Pedir envío».', 'Se generan dos códigos de 4 dígitos: «Código de recogida» y «Código de entrega». Compártelos solo con quien corresponde.', 'Si ves «Algunos archivos no se guardaron», los datos y los códigos sí quedaron registrados. Si los archivos son necesarios, describe en un ticket qué faltó.'],
      evidence: ['Captura del mensaje de error'],
      related: ['KB-APP-015']
    },
    {
      id: 'KB-APP-015', cat: 'app', sub: 'Envíos', level: 'Usuario', module: 'App móvil · Paquetería', priority: 'Alta', faq: true,
      title: '¿Qué hago si el código de recogida o entrega no funciona?',
      tags: 'qr codigo recogida entrega bloqueado incorrecto envio paquete 4 digitos',
      desc: 'e Viajes usa códigos de 4 dígitos (no QR) para confirmar la recogida y la entrega de un paquete.',
      prev: ['El conductor indica que el código es incorrecto', 'El código aparece como bloqueado', 'El conductor ve «El remitente aún no registra los datos del envío.»'],
      steps: ['Hay dos códigos. El «Código de recogida» lo da quien entrega el paquete al conductor; el «Código de entrega» lo da quien recibe. Confirma que se use el correcto en cada momento.', 'El remitente ve ambos códigos en la tarjeta del envío, en el enlace «Códigos».', 'Dicta el código despacio. Si es incorrecto, el sistema indica cuántos intentos quedan.', 'Si el código queda bloqueado por demasiados intentos, contacta a soporte con la fecha, el origen y el destino. Según el caso, el envío podrá cancelarse y solicitarse de nuevo.', 'Si el conductor ve «El remitente aún no registra los datos del envío.», el remitente debe completar «Datos del envío».'],
      evidence: ['Captura de la tarjeta del envío', 'Fecha, origen y destino'],
      related: ['KB-APP-014', 'KB-WEB-012']
    },
    {
      id: 'KB-APP-016', cat: 'app', sub: 'Soporte', level: 'Usuario', module: 'App móvil · Ayuda', priority: 'Media', faq: true,
      title: '¿Cómo contacto a soporte desde la app?',
      tags: 'soporte ayuda ticket contactar queja reclamo reportar problema mensaje',
      desc: 'Cómo crear y seguir un ticket de soporte.',
      prev: ['Necesitas ayuda con un viaje, un pago o tu cuenta', 'Tu ticket aparece como «Cerrado»'],
      steps: ['Entra a «Ayuda» (ícono de salvavidas) y toca «Nuevo ticket».', 'Escribe un asunto (máximo 80 caracteres) y cuéntanos qué pasó en «Mensaje» (máximo 1000 caracteres).', 'Si eres pasajero, al terminar un viaje también puedes usar «¿Olvidaste algo o tuviste un problema?»: el ticket queda ligado a ese viaje.', 'Tu ticket pasa de «Abierto» a «En progreso» cuando soporte responde. Mientras la conversación está abierta, se actualiza cada 10 segundos.', 'Si el ticket está «Cerrado», ya no admite respuestas. Abre uno nuevo y menciona el asunto del anterior.'],
      evidence: [],
      related: ['KB-APP-017', 'KB-APP-013']
    },
    {
      id: 'KB-APP-017', cat: 'app', sub: 'Soporte', level: 'Usuario', module: 'App móvil · Ayuda', priority: 'Media',
      title: 'Olvidé un objeto en el vehículo',
      tags: 'olvide objeto perdido cartera celular mochila vehiculo auto',
      desc: 'El pasajero dejó una pertenencia en el vehículo.',
      prev: ['Te diste cuenta de que dejaste algo en el vehículo'],
      steps: ['Al terminar el viaje, en «¿Olvidaste algo o tuviste un problema?» elige «Olvidé un objeto en el vehículo».', 'Si ya cerraste esa pantalla, entra a «Ayuda», toca «Nuevo ticket» y usa un asunto como «Olvidé un objeto».', 'Describe el objeto e indica la fecha, el origen y el destino del viaje. Si los recuerdas, agrega el nombre del conductor y la placa.', 'No compartas datos bancarios ni contraseñas en el ticket.', 'Soporte te responde en el ticket. Revisa la conversación en «Ayuda».'],
      evidence: ['Descripción del objeto', 'Fecha, origen y destino del viaje'],
      related: ['KB-APP-016']
    },

    // ───────────── Operación (conductores) ─────────────
    {
      id: 'KB-OPS-001', cat: 'ops', sub: 'Conductores', level: 'Usuario', module: 'App móvil · Despacho de viajes', priority: 'Alta', faq: true,
      title: 'No me llegan ofertas de viaje',
      tags: 'ofertas solicitudes no llegan conductor conectado viajes trabajo',
      desc: 'El conductor está conectado pero no recibe solicitudes.',
      prev: ['El interruptor muestra «Conectado» y ves «Buscando viajes cerca de ti…» por mucho tiempo', 'No te llegan solicitudes de envío'],
      steps: ['Activa el interruptor «Conectado» y mantén la app abierta en pantalla: no hay notificaciones push y las ofertas solo llegan con la app abierta.', 'Permite el acceso a la ubicación y mantén el GPS activo. Tu posición se envía mientras estás conectado.', 'En tu perfil, sección «Servicio», revisa tu categoría y el interruptor «Recibir envíos de paquetería». Si está apagado no recibirás envíos. Si no ves la sección «Servicio», crea un ticket desde «Ayuda».', 'Si la app te desconectó o te pausó, vuelve a activar «Conectado» cuando termine la pausa.', 'Si sigues sin ofertas en una zona con demanda, repórtalo indicando hora y ubicación aproximada.'],
      evidence: ['Captura de la pantalla principal', 'Hora y zona'],
      related: ['KB-OPS-002', 'KB-OPS-004', 'KB-TEC-002']
    },
    {
      id: 'KB-OPS-002', cat: 'ops', sub: 'Conductores', level: 'Usuario', module: 'App móvil · Despacho de viajes', priority: 'Media',
      title: 'La app me desconectó o me puso en pausa',
      tags: 'desconectado pausa temporal penalizacion rechazos ignorar ofertas',
      desc: 'El sistema desconecta o pausa al conductor según las reglas configuradas por administración.',
      prev: ['Aparece «Te desconectamos»', 'Aparece «Pausa temporal»'],
      steps: ['Cada oferta muestra una cuenta regresiva de 20 segundos para responder.', 'Si dejas pasar varias ofertas seguidas, el sistema te desconecta («Te desconectamos»).', 'Si rechazas muchas ofertas en poco tiempo, el sistema te pausa («Pausa temporal»). Cuántas ofertas cuentan y cuánto dura la pausa lo define administración.', 'Cuando termine la pausa, vuelve a activar el interruptor «Conectado».', 'Desconéctate con el interruptor cuando dejes de trabajar. Hacerlo con una oferta en pantalla no cuenta como ignorarla.'],
      evidence: ['Captura del aviso', 'Hora en que ocurrió'],
      related: ['KB-OPS-001', 'KB-WEB-008']
    },
    {
      id: 'KB-OPS-003', cat: 'ops', sub: 'Conductores', level: 'Usuario', module: 'App móvil · Despacho de viajes', priority: 'Media',
      title: 'No puedo aceptar un viaje',
      tags: 'aceptar oferta viaje no es para ti otro conductor tomo',
      desc: 'Errores al aceptar una oferta de viaje.',
      prev: ['Aparece «No se pudo aceptar el viaje»', 'Aparece «Este viaje no es para ti»'],
      steps: ['«No se pudo aceptar el viaje» suele significar que otro conductor lo tomó primero.', '«Este viaje no es para ti» indica que la categoría no corresponde a tu vehículo o que tienes desactivados los envíos de paquetería.', 'Revisa tu categoría en el perfil, sección «Servicio».', 'Responde antes de que termine la cuenta regresiva de la oferta.', 'Si el error se repite con ofertas que sí te corresponden, repórtalo con la hora.'],
      evidence: ['Captura del aviso', 'Hora'],
      related: ['KB-OPS-004', 'KB-OPS-001']
    },
    {
      id: 'KB-OPS-004', cat: 'ops', sub: 'Vehículos', level: 'Usuario', module: 'App móvil · Perfil de conductor', priority: 'Baja',
      title: 'La categoría de mi vehículo no es la correcta',
      tags: 'categoria vehiculo economico confort xl moto auto placa',
      desc: 'Cómo se asigna la categoría del vehículo y qué viajes recibe cada una.',
      prev: ['Tu perfil muestra una categoría distinta a la de tu vehículo', 'No recibes viajes de cierta categoría'],
      steps: ['La categoría la asigna administración según tu vehículo (placa). La ves en tu perfil, sección «Servicio». Si no ves esa sección, crea un ticket desde «Ayuda».', 'En «Servicio» verás «Tu categoría: …» y las categorías de viaje que recibes. Por ejemplo, un vehículo Confort también recibe viajes Económico.', 'El tipo de vehículo (Auto o Moto) se elige al registrarte; la categoría final la confirma administración.', 'Si la categoría no es correcta, crea un ticket desde «Ayuda» con tu placa, marca, modelo y año.', 'Mientras se corrige, seguirás recibiendo las ofertas de tu categoría actual.'],
      evidence: ['Placa, marca, modelo y año', 'Captura de la sección «Servicio»'],
      related: ['KB-OPS-003', 'KB-WEB-003']
    },
    {
      id: 'KB-OPS-005', cat: 'ops', sub: 'Finalización de viajes', level: 'Usuario', module: 'App móvil · Viaje del conductor', priority: 'Alta', faq: true,
      title: 'Problemas con la finalización de un viaje',
      tags: 'finalizar terminar cerrar viaje cobrar iniciar llegue error registro pago',
      desc: 'El conductor no puede avanzar o cerrar un viaje.',
      prev: ['Aparece «No se pudo marcar la llegada» o «No se pudo iniciar el viaje»', 'Aparece «No pudimos cerrar el viaje»', 'El pago no se registra al cerrar'],
      steps: ['Sigue el botón principal en orden: «Llegué al punto», «Iniciar viaje», «Finalizar viaje» y «Cobrar y calificar».', 'En envíos necesitas el código de recogida para iniciar y el código de entrega para finalizar.', 'Si un botón falla, revisa tu conexión y tócalo una sola vez más.', 'Al cerrar verás «Cobra en efectivo» con el monto. La app registra el pago automáticamente; si falla, toca «Reintentar registro». Si aparece «No pudimos cerrar el viaje», usa «Reintentar».', 'El conductor no puede cancelar viajes desde la app. Si necesitas cancelar, comunícate con soporte para que administración lo revise.'],
      evidence: ['Captura del error', 'Hora, origen y destino del viaje'],
      related: ['KB-OPS-006', 'KB-TEC-003', 'KB-APP-015']
    },
    {
      id: 'KB-OPS-006', cat: 'ops', sub: 'Ganancias', level: 'Usuario', module: 'App móvil · Mis ganancias', priority: 'Media',
      title: 'Mis ganancias no coinciden',
      tags: 'ganancias comision dinero pago semana mes conductor espera',
      desc: 'El conductor no entiende el cálculo de sus ganancias.',
      prev: ['El total de «Mis ganancias» no coincide con lo que cobraste', 'Aparece «No pudimos cargar tus ganancias»'],
      steps: ['En «Mis ganancias» filtra por «Hoy», «Esta semana» (lunes a domingo) o «Este mes».', 'Tu ganancia es el total cobrado menos la comisión de la plataforma, que ves en el recibo de cada viaje.', 'El tiempo de espera se cuenta desde «Llegué al punto» hasta «Iniciar viaje». Hay minutos gratis y administración puede desactivar o limitar este cobro. Si cierras la app entre esos dos botones, la espera no se cuenta.', 'Los viajes cancelados no suman ganancias.', 'Si algo no cuadra, crea un ticket con la fecha, el origen y el destino de los viajes en duda.'],
      evidence: ['Captura de «Mis ganancias»', 'Viajes en duda'],
      related: ['KB-OPS-005', 'KB-WEB-010']
    },

    // ───────────── Seguridad ─────────────
    {
      id: 'KB-SEC-001', cat: 'sec', sub: 'SOS', level: 'Usuario', module: 'App móvil · SOS', priority: 'Crítica', faq: true,
      title: '¿Cómo uso el botón SOS?',
      tags: 'sos emergencia peligro policia 911 ayuda alerta seguridad audio',
      desc: 'Cómo enviar una alerta de emergencia durante un viaje.',
      prev: ['Te sientes en riesgo durante un viaje', 'Aparece «No se pudo enviar la alerta»'],
      steps: ['Toca el botón rojo «SOS». Está disponible para el pasajero desde que se asigna conductor y para el conductor desde que acepta el viaje hasta que lo finaliza.', 'En el menú «Emergencia» elige «Llamar a la policía (911)» si estás en peligro, o «Alertar a la plataforma».', 'La alerta envía tu ubicación y los datos del viaje, y actualiza tu ubicación cada 15 segundos durante 5 minutos mientras la pantalla del viaje siga abierta y el permiso de ubicación esté activo.', 'Puedes grabar hasta 60 segundos de audio como evidencia; la otra persona no recibe ningún aviso. Necesitas permitir el micrófono.', 'Si ves «No se pudo enviar la alerta», usa «Llamar a soporte» o «Llamar al 911».'],
      evidence: [],
      related: ['KB-WEB-005', 'KB-SEC-003']
    },
    {
      id: 'KB-SEC-002', cat: 'sec', sub: 'Sesiones', level: 'Usuario', module: 'App móvil · Sesión', priority: 'Media',
      title: 'La app cerró mi sesión sola',
      tags: 'sesion cerrada expulso salio suspendida cuenta bloqueada',
      desc: 'La app vuelve a la pantalla de inicio de sesión sin aviso.',
      prev: ['Abres la app y te pide iniciar sesión de nuevo', 'No hubo ningún mensaje antes de salir'],
      steps: ['Normalmente la sesión se guarda y se renueva sola.', 'Si el servidor rechaza tu sesión, por ejemplo porque la cuenta fue suspendida o administración cambió tu rol, la app la cierra sin mostrar aviso.', 'Inicia sesión de nuevo con tu correo y contraseña.', 'Si no puedes entrar, comunícate con soporte de e Viajes para que revisen el estado de tu cuenta.', 'Si recuperaste tu contraseña recientemente, entra con la contraseña nueva.'],
      evidence: ['Hora en que ocurrió'],
      related: ['KB-APP-006', 'KB-WEB-003']
    },
    {
      id: 'KB-SEC-003', cat: 'sec', sub: 'Contraseñas', level: 'Usuario', module: 'App móvil · Cuenta', priority: 'Media',
      title: 'Cómo proteger mi cuenta y mis datos',
      tags: 'seguridad proteger cuenta datos privacidad contrasena codigos fraude',
      desc: 'Buenas prácticas para mantener segura tu cuenta de e Viajes.',
      prev: ['Alguien te pide tus códigos o tu contraseña', 'Crees que otra persona usa tu cuenta'],
      steps: ['Nunca compartas tu contraseña ni los códigos de 6 dígitos que llegan a tu correo.', 'Comparte los códigos de envío solo con quien entrega o recibe el paquete.', 'Si crees que alguien conoce tu contraseña, cámbiala desde tu perfil en «Cambiar clave»; recibirás un código en tu correo para confirmar.', 'Usa «Cerrar sesión» en tu perfil si prestas o cambias de teléfono.', 'En los tickets nunca incluyas datos de tarjetas, contraseñas ni códigos.'],
      evidence: [],
      related: ['KB-APP-004', 'KB-SEC-002']
    },

    // ───────────── Problemas técnicos ─────────────
    {
      id: 'KB-TEC-001', cat: 'tec', sub: 'Geolocalización', level: 'Usuario', module: 'App móvil · Mapa', priority: 'Media', faq: true,
      title: '¿Qué hago si la ubicación aparece incorrecta?',
      tags: 'ubicacion gps mapa incorrecta localizacion punto partida permiso sin señal',
      desc: 'El mapa muestra una ubicación equivocada o no la encuentra.',
      prev: ['El origen aparece en otro lugar', 'Ves «Obteniendo tu ubicación…» o «Elige tu punto de partida»', 'El pasajero ve «Sin señal del conductor»'],
      steps: ['Activa la ubicación del teléfono y permite a e Viajes usarla mientras la app está en uso. La app no usa ubicación en segundo plano.', 'Toca el botón del mapa para centrar en tu ubicación actual.', 'Si el origen sigue mal, escríbelo en «Punto de partida» y elige el resultado correcto.', 'Sin permiso de ubicación, el mapa se queda en la región predeterminada y debes buscar el origen a mano.', 'Conductores: tu ubicación solo se envía con la app abierta. Si el pasajero ve «Sin señal del conductor», revisa el GPS y el internet.'],
      evidence: ['Captura del mapa', 'Dirección real donde estabas'],
      related: ['KB-APP-009', 'KB-TEC-003']
    },
    {
      id: 'KB-TEC-002', cat: 'tec', sub: 'Notificaciones', level: 'Usuario', module: 'App móvil · Avisos', priority: 'Media', faq: true,
      title: '¿Cómo soluciono un problema de notificaciones?',
      tags: 'notificaciones avisos push alertas no llegan sonido vibracion',
      desc: 'La app no envía notificaciones push: los avisos se muestran dentro de la app.',
      prev: ['No te enteraste de que el conductor llegó', 'No recibes avisos con la app cerrada', 'El conductor no recibe ofertas con la app en segundo plano'],
      steps: ['e Viajes por ahora no envía notificaciones push. Los avisos aparecen dentro de la app, por ejemplo «Tu conductor llegó» con vibración.', 'Mantén la app abierta en pantalla mientras esperas un viaje o una oferta.', 'Revisa que el modo de ahorro de batería no cierre la app.', 'Las respuestas de soporte se ven en «Ayuda» y se actualizan mientras la conversación está abierta.', 'Si un aviso dentro de la app no aparece aunque la tengas abierta, repórtalo con la hora y lo que esperabas ver.'],
      evidence: ['Hora y aviso esperado'],
      related: ['KB-OPS-001', 'KB-TEC-003']
    },
    {
      id: 'KB-TEC-003', cat: 'tec', sub: 'Sincronización', level: 'Soporte', module: 'App móvil y panel · Viajes', priority: 'Alta', faq: true,
      title: 'El estado del viaje no coincide entre la app y la plataforma web',
      tags: 'sincronizacion estado viaje app panel web no se actualiza diferente atascado pago pendiente',
      desc: 'El estado de un viaje en la app no coincide con el del panel de administración.',
      prev: ['El conductor finalizó el viaje pero el panel muestra otro estado', 'El pasajero ve «Pago pendiente» después de pagar', 'Un viaje aparece como «Atascado» en el mapa en vivo'],
      steps: ['Busca el viaje en «Viajes» por pasajero, conductor, dirección o código EV-.', 'Ten en cuenta que los nombres cambian según quién lo ve: «Sin conductores» en el panel es «Sin conductores disponibles» para el pasajero y «Expirado» para el conductor; «Pagado» es «Cobrado» para el conductor.', 'Abre la «Bitácora» del viaje para ver cada evento y su hora. La app y el mapa en vivo consultan el estado cada pocos segundos.', 'El recibo muestra «Pago pendiente» hasta que el conductor registra el cobro. Conciliar en «Pagos y conciliación» solo confirma que el dinero llegó; no cambia lo que ve el usuario.', 'Si el viaje sigue abierto por error (más de 3 horas aparece como «Atascado»), cancélalo con motivo. Si los estados siguen sin coincidir, escala a Desarrollo con el código EV-, la hora y capturas de ambos estados.'],
      evidence: ['Código del viaje (EV-…)', 'Capturas de la app y del panel', 'Hora de cada acción'],
      related: ['KB-WEB-004', 'KB-WEB-009', 'KB-OPS-005']
    },
    {
      id: 'KB-TEC-004', cat: 'tec', sub: 'Conexión', level: 'Usuario', module: 'App móvil · Conexión', priority: 'Media',
      title: 'Aparece «Sin conexión» o «Tuvimos un problema»',
      tags: 'sin conexion internet error servidor red problema no carga',
      desc: 'Mensajes generales de conexión y servidor.',
      prev: ['Aparece «Sin conexión. Revisa tu internet e inténtalo de nuevo.»', 'Aparece «Tuvimos un problema. Inténtalo en unos minutos.»', 'Aparece «Este servicio todavía no está disponible.»'],
      steps: ['«Sin conexión...» aparece cuando no hay internet o la respuesta tarda demasiado. Cambia entre wifi y datos y vuelve a intentar.', '«Tuvimos un problema...» aparece ante un error que el servidor no explicó. Espera unos minutos antes de repetir la acción.', '«Este servicio todavía no está disponible.» aparece al pedir un viaje si la función aún no está activa.', 'Si una pantalla muestra «Reintentar», úsalo una vez antes de cerrar la app.', 'Si el error se repite, repórtalo con el mensaje exacto, la hora y la pantalla.'],
      evidence: ['Captura del mensaje', 'Hora y pantalla'],
      related: ['KB-APP-009']
    },

    // ───────────── Plataforma web (nivel Soporte) ─────────────
    {
      id: 'KB-WEB-001', cat: 'web', sub: 'Acceso', level: 'Soporte', module: 'Panel · Inicio de sesión', priority: 'Alta',
      title: 'No puedo entrar al panel de administración',
      tags: 'panel admin entrar login sesion expiro permisos administrador',
      desc: 'Errores al iniciar sesión en el panel web.',
      prev: ['Aparece «Correo o contraseña incorrectos.»', 'Aparece «Esta cuenta no tiene permisos de administrador...»', 'Aparece «No pudimos conectar con el servidor...»', 'El panel te regresa a la pantalla de inicio de sesión'],
      steps: ['Solo las cuentas con rol de administrador pueden entrar al panel.', '«Correo o contraseña incorrectos.» indica credenciales erróneas.', '«Esta cuenta no tiene permisos de administrador» significa que la cuenta no tiene ese rol: pide acceso al equipo de e Viajes.', '«No pudimos conectar con el servidor» indica que el servidor no responde: avisa al equipo técnico.', 'La sesión dura mientras la pestaña esté abierta. Si la sesión vence, el panel te lleva al inicio de sesión; al entrar regresarás a la misma página.'],
      evidence: ['Captura del mensaje', 'Hora'],
      related: ['KB-WEB-011', 'KB-WEB-013']
    },
    {
      id: 'KB-WEB-002', cat: 'web', sub: 'Documentos', level: 'Soporte', module: 'Panel · Documentos', priority: 'Alta',
      title: 'Revisar los documentos de un conductor',
      tags: 'documentos aprobar rechazar conductor registro solicitud licencia',
      desc: 'Cómo aprobar o rechazar las solicitudes de registro de conductores.',
      prev: ['El panel muestra «Documentos pendientes»', 'Un conductor pregunta por el estado de su registro'],
      steps: ['En «Documentos», pestaña «Pendientes», las solicitudes se agrupan por persona, la más antigua primero.', 'Revisa la foto de rostro, cada documento y el vehículo. Los PDF se pueden abrir en otra pestaña.', 'Aprueba o rechaza documento por documento, o toda la solicitud con «Aprobar solicitud» o «Rechazar solicitud».', 'Al rechazar, el motivo es obligatorio. Escríbelo claro, por ejemplo: «la foto está borrosa, vuelve a subirla».', 'La app del conductor no muestra el estado de cada documento: si rechazas algo, informa al conductor por su ticket.'],
      evidence: [],
      related: ['KB-APP-002', 'KB-WEB-003']
    },
    {
      id: 'KB-WEB-003', cat: 'web', sub: 'Usuarios', level: 'Soporte', module: 'Panel · Usuarios', priority: 'Alta',
      title: 'Suspender, reactivar o cambiar roles de un usuario',
      tags: 'usuario suspender activar bloquear rol conductor pasajero vehiculo categoria',
      desc: 'Acciones sobre cuentas de usuario y vehículos.',
      prev: ['Necesitas bloquear temporalmente una cuenta', 'Un usuario necesita otro rol o categoría'],
      steps: ['En «Usuarios» abre el perfil. «Suspender cuenta» impide iniciar sesión y pedir o aceptar viajes, cierra sus sesiones y, si es conductor, lo desconecta. «Activar cuenta» lo revierte.', 'En la tarjeta «Roles», un usuario no puede ser pasajero y conductor a la vez. Al guardar, sus sesiones se cierran.', 'No se puede quitar el rol de conductor si tiene un viaje activo, ni quitarte a ti mismo el rol de administrador.', 'En la tarjeta «Vehículo» asigna la categoría (Económico, Confort, XL o Moto) y activa o desactiva el vehículo.', '«Recibe envíos» solo se consulta en el panel: el conductor lo cambia en su perfil, sección «Servicio».'],
      evidence: [],
      related: ['KB-SEC-002', 'KB-OPS-004']
    },
    {
      id: 'KB-WEB-004', cat: 'web', sub: 'Viajes', level: 'Soporte', module: 'Panel · Viajes y mapa en vivo', priority: 'Alta',
      title: 'Buscar, revisar o cancelar un viaje',
      tags: 'viaje buscar cancelar atascado mapa en vivo bitacora codigo ev',
      desc: 'Cómo localizar un viaje y cancelarlo desde administración.',
      prev: ['Un viaje aparece como «Atascado»', 'Necesitas cancelar un viaje que el conductor no puede cerrar'],
      steps: ['En «Viajes» busca por pasajero, conductor, dirección o código. Si escribes un código EV- se abre directamente ese viaje.', 'Usa las pestañas «Completados», «Cancelados», «Con incidente» y «Paquetería» para filtrar.', 'En «Mapa en vivo» solo aparecen viajes aceptados, con conductor en el punto o en curso. Los conductores sin señal por más de 2 minutos se ven en gris.', 'Un viaje «Atascado» lleva más de 3 horas activo. Revisa su «Bitácora» antes de actuar.', 'Para cancelar usa «Cancelar viaje» y escribe el motivo (3 a 200 caracteres). Pasajero y conductor lo verán cancelado y no se puede deshacer. Los viajes terminados o «Sin conductores» no se pueden cancelar.'],
      evidence: [],
      related: ['KB-TEC-003', 'KB-OPS-005']
    },
    {
      id: 'KB-WEB-005', cat: 'web', sub: 'Incidencias', level: 'Soporte', module: 'Panel · Alertas SOS', priority: 'Crítica',
      title: 'Atender una alerta SOS',
      tags: 'sos alerta emergencia atender escalar cerrar ubicacion audio',
      desc: 'Procedimiento para atender las emergencias enviadas desde la app.',
      prev: ['Hay alertas «Activa» en rojo en «Alertas SOS»'],
      steps: ['En «Alertas SOS» las alertas activas aparecen en rojo. La lista se actualiza cada 5 segundos.', 'Revisa quién la envió, el viaje, la ubicación («Abrir en Google Maps») y el audio, si existe.', 'Usa «Marcar atendida» al tomarla y registra tus «Notas de seguimiento».', 'Usa «Escalar», indica el «Área» y una nota de 5 a 200 caracteres. Una alerta cerrada no se puede escalar.', 'Cierra la alerta al terminar con «Cerrar alerta». Una alerta cerrada no se puede reabrir.'],
      evidence: [],
      related: ['KB-SEC-001', 'KB-WEB-006']
    },
    {
      id: 'KB-WEB-006', cat: 'web', sub: 'Incidencias', level: 'Soporte', module: 'Panel · Soporte', priority: 'Alta',
      title: 'Responder un ticket de soporte',
      tags: 'ticket responder soporte estado cerrar resuelto conversacion',
      desc: 'Cómo responder tickets y cambiar su estado.',
      prev: ['Hay tickets «Abierto» en «Soporte»', 'Un usuario no puede responder en su ticket'],
      steps: ['En «Soporte» busca por asunto, usuario o número de ticket.', 'En la pestaña «Conversación» escribe tu respuesta (hasta 1000 caracteres) y toca «Enviar» o presiona Ctrl/⌘ + Enter.', 'Al responder un ticket «Abierto» pasa a «En atención». En la app el usuario ve ese estado como «En progreso».', '«Resuelto» y «Cerrado» bloquean las respuestas del usuario: en la app ambos se ven como «Cerrado». Para seguir la conversación, cámbialo a «Abierto» o «En atención».', 'Los tickets no tienen asignación: coordina con tu equipo quién atiende cada uno.'],
      evidence: [],
      related: ['KB-APP-016', 'KB-WEB-005']
    },
    {
      id: 'KB-WEB-007', cat: 'web', sub: 'Configuración', level: 'Soporte', module: 'Panel · Tarifas', priority: 'Media',
      title: 'Configurar tarifas y multiplicadores',
      tags: 'tarifas precio multiplicador demanda clima evento comision base km minuto',
      desc: 'Cómo cambiar los precios por categoría y los multiplicadores.',
      prev: ['Un cambio de tarifa no se refleja', 'No puedes guardar una tarifa'],
      steps: ['En «Tarifas» cada categoría tiene base, por km, por minuto, espera, mínimo, comisión y multiplicador máximo.', 'Los cambios se aplican desde la siguiente cotización, no a viajes ya cotizados.', 'Si no puedes guardar, corrige los campos marcados: montos mayores o iguales a 0, minutos gratis de 0 a 120, comisión de 0 a 50 % y multiplicador máximo de 1 a 3.', 'En «Multiplicadores», los de tipo Evento pueden tener inicio y fin en la hora local de tu navegador.', 'Al activar un multiplicador de tipo Evento, el panel avisa que cambia lo que se cobra a todos los pasajeros. Cada categoría define su «Mult. máx.» (de 1 a 3).'],
      evidence: [],
      related: ['KB-WEB-008', 'KB-APP-012']
    },
    {
      id: 'KB-WEB-008', cat: 'web', sub: 'Configuración', level: 'Soporte', module: 'Panel · Reglas de conductores', priority: 'Media',
      title: 'Ajustar las reglas de conductores',
      tags: 'reglas conductores pausa desconexion ofertas rechazos cancelacion retencion espera expiracion',
      desc: 'Reglas de ofertas, pausas, cancelación y cobro por espera.',
      prev: ['Los conductores se pausan o desconectan con frecuencia', 'Los viajes expiran sin conductor muy pronto'],
      steps: ['En «Reglas de conductores» ajusta las ofertas ignoradas para desconectar y los rechazos para pausar. Nota: la app del conductor muestra siempre una cuenta regresiva de 20 segundos, aunque la regla «Tiempo para responder una oferta» tenga otro valor.', 'Define la ventana para contar rechazos y la duración de la pausa.', 'Configura la expiración de viajes sin conductor: al vencer, el viaje queda como «Sin conductores».', 'Define la retención por cancelación y si se permite cancelar con conductor asignado.', 'Activa o desactiva el cobro por tiempo de espera y su tope. Guarda cada regla con «Guardar».'],
      evidence: [],
      related: ['KB-OPS-002', 'KB-APP-010']
    },
    {
      id: 'KB-WEB-009', cat: 'web', sub: 'Pagos', level: 'Soporte', module: 'Panel · Pagos y conciliación', priority: 'Alta',
      title: 'Conciliar o revertir un pago',
      tags: 'pago conciliar revertir conciliacion efectivo referencia bitacora',
      desc: 'Cómo confirmar que llegó el dinero de un viaje o anular un pago.',
      prev: ['Hay pagos «Sin conciliar»', 'Un pago se registró por error'],
      steps: ['En «Pagos y conciliación» filtra por «Sin conciliar».', 'Usa «Conciliar» cuando confirmes que el dinero llegó. La referencia y la nota son opcionales y quedan en la bitácora.', '«Revertir» anula el pago y el viaje vuelve a figurar sin pagar. El motivo es obligatorio (5 a 200 caracteres).', 'Abre «Bitácora y detalle» para ver intentos, aprobaciones, rechazos, reversas y conciliaciones, y su origen (app, proveedor o panel).', 'Revisa «Auditoría», pestaña «Pagos», para saber quién hizo cada cambio.'],
      evidence: [],
      related: ['KB-TEC-003', 'KB-WEB-010']
    },
    {
      id: 'KB-WEB-010', cat: 'web', sub: 'Reportes', level: 'Soporte', module: 'Panel · Ganancias y auditoría', priority: 'Baja',
      title: 'Generar reportes de ganancias y auditoría',
      tags: 'reporte ganancias csv exportar excel auditoria comision periodo',
      desc: 'Cómo consultar y exportar ganancias, y revisar quién cambió qué.',
      prev: ['Necesitas un reporte de ganancias por conductor', 'Necesitas saber quién hizo un cambio'],
      steps: ['En «Ganancias» elige el periodo y, si quieres, un conductor.', '«Exportar CSV» descarga viajes, total cobrado, comisión y ganancia por conductor. El botón se desactiva si no hay datos.', 'El «Panel» resume viajes, ingresos, conductores en línea y pendientes del periodo elegido.', 'En «Auditoría» revisa cambios por pestaña: Tickets, Viajes, Pagos, Documentos, Roles y SOS.', 'Los cambios de estado de usuarios, vehículos y tarifas aún no tienen registro de auditoría propio.'],
      evidence: [],
      related: ['KB-WEB-009', 'KB-OPS-006']
    },
    {
      id: 'KB-WEB-011', cat: 'web', sub: 'Configuración', level: 'Soporte', module: 'Panel · General', priority: 'Media',
      title: 'Una sección del panel no está disponible',
      tags: 'seccion no disponible error carga reintentar panel funcion pendiente',
      desc: 'Mensajes que indican funciones pendientes o errores de carga en el panel.',
      prev: ['Aparece «Esta sección se activa cuando se aplique su script SQL en la base»', 'Aparece «Esta acción aún no está disponible...»', 'Aparece «No pudimos cargar esta información»'],
      steps: ['«Esta sección se activa cuando se aplique su script SQL en la base» indica que la función existe en el panel pero falta activarla en el servidor.', '«Esta acción aún no está disponible» indica lo mismo para una acción concreta.', 'Reporta ambos casos al equipo técnico con el nombre de la sección.', 'Si ves «No pudimos cargar esta información», usa «Reintentar».', 'Si el error continúa, escala a Desarrollo con la página, la hora y el mensaje exacto.'],
      evidence: ['Captura de la sección', 'Hora'],
      related: ['KB-WEB-001']
    },
    {
      id: 'KB-WEB-012', cat: 'web', sub: 'Viajes', level: 'Soporte', module: 'Panel · Envíos', priority: 'Media',
      title: 'Revisar envíos y códigos bloqueados',
      tags: 'envios paqueteria codigo bloqueado recogida entrega categorias envio',
      desc: 'Cómo revisar el estado de un envío y sus códigos.',
      prev: ['Un usuario reporta un código de envío bloqueado', 'Un envío aparece «Sin datos de envío»'],
      steps: ['En «Envíos» busca por viaje, destinatario, teléfono, pasajero o conductor.', 'Abre el viaje: la tarjeta «Envío de paquetería» muestra destinatario, tamaño, archivos y los códigos de recogida y entrega.', 'Junto a cada código verás «Validado», los intentos restantes o «Bloqueado».', 'El panel no permite desbloquear ni regenerar códigos. Si un código está bloqueado, evalúa cancelar el viaje con motivo para que el usuario lo solicite de nuevo.', '«Sin datos de envío» indica que el remitente aún no registró destinatario ni descripción.'],
      evidence: [],
      related: ['KB-APP-015', 'KB-WEB-004']
    },
    {
      id: 'KB-WEB-013', cat: 'web', sub: 'Acceso', level: 'Soporte', module: 'Panel · Permisos', priority: 'Baja',
      title: 'Asignar permisos a una cuenta de Soporte',
      tags: 'permisos roles soporte acceso lectura edicion modulos',
      desc: 'Cómo definir qué puede ver o editar una cuenta de Soporte.',
      prev: ['Una cuenta de Soporte necesita acceso a un módulo'],
      steps: ['En «Permisos» busca al usuario (al menos 2 letras).', 'Para cada módulo (Viajes, Usuarios, Documentos, Soporte, SOS, Tarifas, Pagos, Auditoría) elige «Ninguno», «Lectura» o «Edición».', 'Toca «Guardar» y confirma los cambios.', 'Los administradores siempre tienen acceso completo.', 'Por ahora el panel solo permite entrar a administradores, aunque los permisos de Soporte ya se guardan.'],
      evidence: [],
      related: ['KB-WEB-001', 'KB-WEB-003']
    }
  ]
};
