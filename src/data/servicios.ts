/**
 * Páginas de servicio (/servicios/<slug>). Cada entrada genera su página, su enlace en el
 * catálogo y su línea en /llms.txt. Solo hechos verificables: nada de clientes, cifras ni casos inventados.
 */
export interface Servicio {
  slug: string;
  icon: string;
  nombre: string;
  /** Título SEO sin la marca: la plantilla la agrega. Ideal: menos de 45 caracteres. */
  tituloSeo: string;
  descripcionSeo: string;
  h1: string;
  /** Respuesta directa de 2 o 3 frases: es lo que citan los buscadores con IA. */
  resumen: string;
  secciones: { titulo: string; parrafos?: string[]; lista?: string[] }[];
  faqs: { question: string; answer: string }[];
  /** Slugs de artículos del blog relacionados. */
  articulos?: { texto: string; href: string }[];
}

export const servicios: Servicio[] = [
  {
    slug: 'software-a-medida',
    icon: 'tabler:code',
    nombre: 'Software a medida',
    tituloSeo: 'Software a medida en Montería',
    descripcionSeo:
      'Desarrollamos software a medida para empresas de Montería y Córdoba: inventario, clientes, reportes y operación en un solo sistema. Asesoría inicial gratis.',
    h1: 'Software a medida para empresas en Montería y Córdoba',
    resumen:
      'Tache Technology desarrolla software a medida desde Montería para empresas de Córdoba y de toda Colombia. Construimos sistemas web para manejar inventario, clientes, entregas, citas y reportes según el proceso real de cada negocio, sin obligarlo a adaptarse a un programa genérico.',
    secciones: [
      {
        titulo: '¿Cuándo conviene un sistema propio?',
        parrafos: [
          'Un sistema a medida se justifica cuando el desorden ya cuesta dinero: datos copiados a mano entre varias hojas de cálculo, inventarios que no cuadran o reportes que toman horas. Si un programa comercial ya cubre tu proceso, te conviene usarlo, y te lo diremos en la primera conversación.',
        ],
      },
      {
        titulo: 'Qué podemos construir',
        lista: [
          'Control de inventario con movimientos, alertas y reportes.',
          'Seguimiento de entregas, rutas y estados.',
          'Agendamiento de citas y gestión de pacientes o clientes.',
          'Portales de clientes y paneles administrativos con roles de usuario.',
          'Conexión con pagos, facturación, CRM, ERP y otras plataformas por API.',
        ],
      },
      {
        titulo: '¿Cuánto cuesta un software a medida?',
        parrafos: [
          'Como referencia, una plataforma o aplicación web a medida en Colombia suele costar entre $5.000.000 y más de $20.000.000 COP. El valor depende de los módulos, los tipos de usuario, las integraciones y los datos que haya que migrar. Empezar por el módulo que más duele permite invertir por etapas.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Quién desarrolla software a medida en Montería?',
        answer:
          'Tache Technology es una empresa de desarrollo de software ubicada en Montería, Córdoba. Fue ganadora del Programa Transformación Digital para MiPYMES de la Cámara de Comercio de Montería en noviembre de 2024.',
      },
      {
        question: '¿Cuánto tarda un proyecto de software a medida?',
        answer:
          'Depende del alcance: un sistema completo puede tomar varios meses. En la fase de planificación entregamos un tiempo estimado y trabajamos con avances y validaciones semanales.',
      },
      {
        question: '¿Puedo empezar con una sola parte del sistema?',
        answer:
          'Sí. Se puede empezar con el módulo más urgente, ponerlo en uso y ampliar el sistema después según los resultados.',
      },
    ],
    articulos: [
      {
        texto: '¿Cuándo tu empresa necesita software a medida (y cuándo no)?',
        href: '/blog/cuando-tu-empresa-necesita-software-a-medida',
      },
      {
        texto: 'Control de inventario: ¿Excel, un programa comercial o un sistema a medida?',
        href: '/blog/control-de-inventario-excel-o-sistema',
      },
    ],
  },
  {
    slug: 'paginas-web',
    icon: 'tabler:world',
    nombre: 'Páginas web profesionales',
    tituloSeo: 'Diseño de páginas web en Montería',
    descripcionSeo:
      'Diseño y desarrollo de páginas web y tiendas en línea en Montería, Córdoba. Sitios rápidos, adaptados a celular y listos para Google. Asesoría inicial gratis.',
    h1: 'Diseño de páginas web en Montería',
    resumen:
      'Tache Technology diseña y desarrolla páginas web y tiendas en línea para negocios de Montería, Córdoba y el resto de Colombia. Entregamos sitios rápidos, adaptados a celular, conectados a WhatsApp y preparados para aparecer en Google.',
    secciones: [
      {
        titulo: 'Qué tipo de sitio necesitas',
        lista: [
          'Sitio institucional: presenta quién eres, qué ofreces y cómo contactarte.',
          'Página de aterrizaje: una sola página enfocada en una campaña o servicio.',
          'Tienda en línea: catálogo, carrito y pagos integrados.',
          'Catálogo con buscador y filtros: útil para inmobiliarias y negocios con muchas referencias.',
        ],
      },
      {
        titulo: '¿Cuánto cuesta una página web en Montería?',
        parrafos: [
          'Los rangos de referencia que manejamos para Colombia son de $800.000 a $4.000.000 COP para un sitio institucional y de $3.000.000 a $12.000.000 COP para una tienda en línea. Influyen la cantidad de páginas, el diseño, las funciones y quién prepara los textos y las fotos.',
        ],
      },
      {
        titulo: 'Qué revisar antes de contratar',
        lista: [
          'Que el dominio quede a nombre de tu empresa.',
          'Que la propuesta diga por escrito qué se entrega y en qué plazo.',
          'Que el SEO técnico venga incluido: velocidad, encabezados, metadatos y sitemap.',
          'Que quede claro quién se encarga del alojamiento, las copias de seguridad y los cambios posteriores.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Cuánto tarda en estar lista una página web?',
        answer:
          'Una página web sencilla puede estar lista en pocas semanas. El plazo suele depender de qué tan rápido estén definidos los textos, las fotos y las funciones.',
      },
      {
        question: '¿La página va a aparecer en Google?',
        answer:
          'Entregamos el sitio preparado para que Google lo rastree y lo entienda. La posición depende también de la competencia, del contenido y del tiempo, por lo que nadie serio puede garantizar el primer lugar.',
      },
      {
        question: '¿Hacen tiendas en línea con pagos?',
        answer:
          'Sí. Construimos tiendas con catálogo, carrito y métodos de pago integrados para vender en Colombia.',
      },
    ],
    articulos: [
      {
        texto: '¿Cuánto cuesta hacer una página web para tu empresa en Colombia?',
        href: '/blog/cuanto-cuesta-pagina-web-empresa-colombia',
      },
    ],
  },
  {
    slug: 'automatizacion-de-procesos',
    icon: 'tabler:bolt',
    nombre: 'Automatización',
    tituloSeo: 'Automatización de procesos en Montería',
    descripcionSeo:
      'Automatizamos tareas repetitivas para empresas de Montería y Córdoba: formularios, WhatsApp, correos, reportes y sistemas conectados. Asesoría inicial gratis.',
    h1: 'Automatización de procesos para empresas en Montería',
    resumen:
      'Tache Technology automatiza tareas repetitivas para empresas de Montería y Córdoba conectando las herramientas que ya usan: formularios, WhatsApp, correo, hojas de cálculo, bases de datos y sistemas internos. El objetivo es que un dato se escriba una sola vez y llegue solo a donde se necesita.',
    secciones: [
      {
        titulo: 'Tareas que se pueden automatizar',
        lista: [
          'Registrar en una hoja de cálculo o CRM cada solicitud que llega por formulario o WhatsApp.',
          'Enviar confirmaciones, recordatorios y avisos de estado.',
          'Generar y enviar reportes periódicos.',
          'Sincronizar inventario o pedidos entre dos sistemas.',
          'Avisar al responsable cuando algo se sale de lo normal.',
        ],
      },
      {
        titulo: '¿Por dónde empezar?',
        parrafos: [
          'Elige una tarea que se repita a diario, que siga siempre los mismos pasos y que hoy dependa de copiar y pegar. Anota cuánto tiempo toma por semana: ese número sirve para decidir si la automatización se paga sola.',
          'Si el proceso cambia cada vez o nadie lo tiene claro, primero hay que ordenarlo. Automatizar un proceso confuso solo produce errores más rápido.',
        ],
      },
      {
        titulo: 'Con qué trabajamos',
        parrafos: [
          'Usamos herramientas como n8n, WhatsApp Business y APIs, o desarrollo propio con Node.js y Python cuando el caso lo pide.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Tengo que cambiar los programas que ya uso?',
        answer:
          'No necesariamente. Si tus programas permiten conectarse por API o exportar datos, normalmente se pueden integrar sin reemplazarlos.',
      },
      {
        question: '¿Sirve para una empresa pequeña?',
        answer:
          'Sí, cuando hay una tarea repetitiva con suficiente volumen. Si solo ocurre unas pocas veces al mes, es probable que no compense.',
      },
    ],
    articulos: [
      {
        texto: 'Automatización con WhatsApp: cómo responder más sin contratar más personas',
        href: '/blog/automatizacion-whatsapp-empresas-colombia',
      },
    ],
  },
  {
    slug: 'bots-con-ia',
    icon: 'tabler:robot',
    nombre: 'Bots con IA',
    tituloSeo: 'Bots de WhatsApp con IA en Montería',
    descripcionSeo:
      'Bots de WhatsApp y asistentes con inteligencia artificial para empresas de Montería y Córdoba: atención, citas y clientes potenciales. Asesoría inicial gratis.',
    h1: 'Bots de WhatsApp e inteligencia artificial en Montería',
    resumen:
      'Tache Technology desarrolla bots de WhatsApp y asistentes con inteligencia artificial para empresas de Montería, Córdoba y Colombia. Responden preguntas frecuentes, toman datos, agendan citas y pasan la conversación a una persona cuando hace falta.',
    secciones: [
      {
        titulo: 'Qué puede hacer el bot',
        lista: [
          'Responder sobre horarios, precios, ubicación y servicios.',
          'Pedir nombre, necesidad y ciudad antes de pasar el caso a un asesor.',
          'Enviar catálogos, documentos o imágenes.',
          'Agendar citas o reuniones.',
          'Guardar cada contacto en una hoja de cálculo, CRM o sistema interno.',
        ],
      },
      {
        titulo: 'Bot con reglas o bot con IA',
        parrafos: [
          'Un bot con reglas sigue un menú fijo: es más predecible y suele bastar cuando las preguntas son siempre las mismas. Un bot con IA entiende mensajes escritos con libertad, pero necesita información clara de tu negocio y límites sobre lo que puede responder. En muchos casos conviene combinar los dos.',
        ],
      },
      {
        titulo: 'Qué se necesita para empezar',
        lista: [
          'Un número para WhatsApp Business.',
          'La verificación de la empresa ante Meta para usar la API oficial; acompañamos ese trámite.',
          'La lista de preguntas frecuentes con sus respuestas aprobadas.',
          'Definir cuándo y a quién se transfiere la conversación.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Cuánto tarda en implementarse un bot de WhatsApp?',
        answer: 'Un bot básico toma de 2 a 4 semanas, según la complejidad de los flujos.',
      },
      {
        question: '¿El bot reemplaza a mi equipo?',
        answer:
          'No. Se encarga de las consultas repetitivas y entrega a tu equipo las conversaciones que necesitan una persona.',
      },
      {
        question: '¿Vale la pena si recibo pocos mensajes?',
        answer:
          'Con menos de 20 mensajes por semana normalmente no se justifica el costo. En ese caso conviene ordenar primero la atención manual.',
      },
    ],
    articulos: [
      {
        texto: 'Automatización con WhatsApp: cómo responder más sin contratar más personas',
        href: '/blog/automatizacion-whatsapp-empresas-colombia',
      },
    ],
  },
];
