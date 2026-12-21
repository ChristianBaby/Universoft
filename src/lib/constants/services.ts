import type { Service } from "@/lib/types";

export const SERVICES: Service[] = [
  {
    id: "plataformas",
    title: "Desarrollo de software a medida",
    description:
      "Un sistema hecho para cómo trabaja tu empresa, no al revés: deja atrás las hojas de cálculo y los procesos a mano.",
    features: [
      "Un sistema pensado para tus procesos, no una plantilla",
      "Toda la información de tu empresa en un solo lugar",
      "Tus clientes hacen pedidos, pagos y consultas en línea",
      "Se conecta con los sistemas que ya usas",
      "Nosotros lo mantenemos y lo hacemos crecer contigo",
    ],
    icon: "Monitor",
    directAnswer: "Desarrollamos el sistema que tu empresa necesita: portales para clientes, sistemas de gestión, tiendas en línea, intranets y aplicaciones, hechos según cómo trabaja tu negocio. Analizamos tus procesos, construimos la solución, la ponemos en marcha y la mantenemos.",
    href: "/servicios/plataformas",
    image: "/images/stock/plataformas-virtuales.webp",
    heroImage: "/images/stock/plataformas-virtuales.webp",
    longDescription:
      "Cuando el software que existe no se adapta a tu negocio, terminas trabajando con hojas de cálculo, programas que no se hablan entre sí y tareas que se repiten a mano. Construimos un sistema a la medida de tu empresa: primero entendemos cómo trabajas, luego diseñamos la solución contigo y la desarrollamos por etapas para que la veas avanzar. Nos encargamos de ponerla en marcha, capacitar a tu equipo y mantenerla. Al ser a medida, el sistema queda como propiedad de tu empresa.",
    benefits: [
      {
        title: "Se adapta a ti",
        description:
          "Tus procesos, tus reglas y tus reportes. No tienes que cambiar tu forma de trabajar para encajar en un programa genérico.",
        icon: "Users",
      },
      {
        title: "Todo en un solo lugar",
        description:
          "Clientes, ventas, pedidos y reportes en un mismo sistema, accesible desde cualquier lugar con internet.",
        icon: "Database",
      },
      {
        title: "Menos trabajo manual",
        description:
          "Las tareas que hoy se repiten todos los días se hacen solas y tu equipo comete menos errores.",
        icon: "Zap",
      },
      {
        title: "Crece con tu negocio",
        description:
          "Puedes sumar funciones, usuarios y sedes con el tiempo, sin empezar de cero.",
        icon: "TrendingUp",
      },
    ],
    useCases: [
      {
        title: "Quiero que mis clientes hagan todo en línea",
        description:
          "Un portal donde tus clientes consultan sus pedidos, pagan y envían solicitudes sin tener que llamarte.",
      },
      {
        title: "Mi empresa funciona con hojas de cálculo",
        description:
          "Un sistema de gestión que reúne ventas, inventario, personal y operaciones, y te da los reportes que hoy armas a mano.",
      },
      {
        title: "Quiero vender por internet",
        description:
          "Una tienda en línea o un marketplace con catálogo, carrito, pagos y un panel para administrar todo.",
      },
      {
        title: "Mis sistemas no se hablan entre sí",
        description:
          "Conectamos tus programas actuales para que la información pase de uno a otro sin volver a escribirla.",
      },
    ],
    faq: [
      {
        question: "¿Cuánto tiempo toma desarrollar un sistema a medida?",
        answer:
          "Depende de lo que necesites. Trabajamos por etapas: primero entregamos una versión con lo esencial para que empieces a usarla y luego sumamos funciones. El plazo exacto queda en la propuesta.",
      },
      {
        question: "¿Se puede conectar con lo que ya uso?",
        answer:
          "Sí. Podemos conectar tu sistema con pasarelas de pago, sistemas contables, herramientas de correo y otros programas que ya usas.",
      },
      {
        question: "¿Qué pasa después de la entrega?",
        answer:
          "Capacitamos a tu equipo y seguimos a tu lado con mantenimiento: corrección de errores, actualizaciones de seguridad y nuevas funciones cuando tu negocio las necesite. El mantenimiento se acuerda por escrito en la propuesta.",
      },
      {
        question: "¿Funciona en el celular?",
        answer:
          "Sí. Los sistemas se adaptan a celulares, tabletas y computadoras. Si tu proyecto lo requiere, también podemos desarrollar una aplicación para celular.",
      },
    ],
  },
  {
    id: "erp-contabilidad",
    title: "Sistemas ERP, contables y facturación electrónica",
    description:
      "Factura, controla tu inventario y lleva tus cuentas en un solo lugar, sin hojas de cálculo ni dolores de cabeza con SUNAT.",
    features: [
      "Emite facturas y boletas electrónicas en segundos",
      "Sabe en todo momento cuánto vendes y cuánto stock te queda",
      "Tus ventas, compras y caja ordenadas en un solo sistema",
      "Nosotros lo dejamos funcionando y capacitamos a tu equipo",
      "Soporte y mantenimiento para que nunca te quedes sin facturar",
    ],
    icon: "Database",
    directAnswer: "Te entregamos un sistema para facturar electrónicamente, controlar tu inventario y llevar tus cuentas en un solo lugar. Nosotros lo configuramos con SUNAT, pasamos tus datos, capacitamos a tu equipo y lo mantenemos funcionando. Puedes empezar solo con la facturación o tener todo tu negocio integrado.",
    href: "/servicios/erp-contabilidad",
    image: "/images/stock/plataformas-virtuales.webp",
    heroImage: "/images/stock/plataformas-virtuales.webp",
    longDescription:
      "Si hoy facturas en un programa, controlas el stock en un Excel y cuadras la caja en un cuaderno, pierdes tiempo y te expones a errores. Te damos un solo sistema donde vendes, facturas, ves tu inventario y revisas tus números del día. Nosotros nos encargamos de todo: lo dejamos listo para emitir comprobantes electrónicos ante SUNAT, cargamos tus productos y clientes, enseñamos a tu equipo a usarlo y lo mantenemos al día. Tú te dedicas a vender. Si el sistema se hace a medida, queda como propiedad de tu empresa.",
    benefits: [
      {
        title: "Facturas sin complicarte",
        description:
          "Emites tu factura o boleta electrónica al momento de vender, sin entrar a otra página ni volver a escribir los datos del cliente.",
        icon: "Zap",
      },
      {
        title: "Sabes cómo va tu negocio",
        description:
          "Cuánto vendiste, qué productos se están acabando y cómo está tu caja, en un solo lugar.",
        icon: "TrendingUp",
      },
      {
        title: "Menos errores",
        description:
          "Los datos se registran una sola vez y el sistema hace los cálculos. Se reducen los descuadres entre lo que vendes, lo que facturas y lo que tienes en stock.",
        icon: "ShieldCheck",
      },
      {
        title: "Nosotros nos encargamos",
        description:
          "No tienes que entender de sistemas. Lo instalamos, lo configuramos, capacitamos a tu gente y te damos soporte cuando lo necesites.",
        icon: "Users",
      },
    ],
    useCases: [
      {
        title: "Solo quiero facturar electrónicamente",
        description:
          "Te dejamos listo nuestro sistema de facturación electrónica para que emitas facturas, boletas y notas a tus clientes desde el primer día.",
      },
      {
        title: "Tengo una tienda o un almacén",
        description:
          "Vendes, facturas y descuentas el stock en un solo paso. Ves qué se vende más y qué tienes que volver a comprar.",
      },
      {
        title: "Quiero mis cuentas al día",
        description:
          "Ventas, compras, caja, bancos y lo que te deben o debes, ordenado y listo para entregárselo a tu contador.",
      },
      {
        title: "Hoy todo está en Excel",
        description:
          "Pasamos tus productos, clientes y saldos de tus hojas de cálculo al sistema nuevo para que no empieces de cero.",
      },
    ],
    faq: [
      {
        question: "¿Las facturas que emito son válidas ante SUNAT?",
        answer:
          "Sí. El sistema emite facturas, boletas y notas electrónicas y las envía a SUNAT. Nosotros hacemos toda la configuración para que tu empresa empiece a emitir.",
      },
      {
        question: "¿Puedo contratar solo la facturación electrónica?",
        answer:
          "Sí. Puedes contratar solo la facturación, un sistema completo con inventario y contabilidad, o empezar con una parte y sumar el resto después.",
      },
      {
        question: "¿Necesito saber de computación para usarlo?",
        answer:
          "No. El sistema es sencillo y capacitamos a tu equipo durante la puesta en marcha. Si después tienen dudas, nuestro soporte los ayuda.",
      },
      {
        question: "¿El sistema es mío? ¿Hay que pagar mantenimiento?",
        answer:
          "Si el sistema se hace a medida, queda como propiedad de tu empresa. El mantenimiento se paga aparte e incluye actualizaciones, copias de seguridad, corrección de errores y los cambios que SUNAT vaya pidiendo. Las condiciones quedan por escrito en la propuesta.",
      },
      {
        question: "¿Cuánto tarda y cuánto cuesta?",
        answer:
          "Depende de lo que necesites. Primero conversamos sobre cómo trabaja tu negocio y luego te enviamos una propuesta con lo que incluye, el plazo y el precio, sin compromiso.",
      },
    ],
  },
  {
    id: "automatizacion",
    title: "Automatización de procesos con inteligencia artificial",
    description:
      "Deja de hacer a mano las tareas repetitivas: tu negocio responde, registra y avisa solo, para que tu equipo se dedique a vender.",
    features: [
      "Tareas repetitivas que se hacen solas",
      "Respuestas automáticas a las preguntas de tus clientes",
      "Reportes que llegan solos a tu correo o WhatsApp",
      "Avisos cuando algo necesita tu atención",
      "Nosotros lo implementamos y lo mantenemos",
    ],
    icon: "Workflow",
    directAnswer: "Hacemos que las tareas repetitivas de tu negocio se hagan solas: responder preguntas frecuentes de clientes, pasar datos de un lugar a otro, enviar recordatorios y preparar reportes. Usamos inteligencia artificial para que tu equipo gane horas cada semana y se dedique a lo importante.",
    href: "/servicios/automatizacion",
    image: "/images/stock/plataformas-virtuales.webp",
    heroImage: "/images/stock/plataformas-virtuales.webp",
    longDescription:
      "¿Cuántas horas a la semana pasa tu equipo copiando datos, respondiendo las mismas preguntas por WhatsApp o armando el mismo reporte? Revisamos cómo trabajan, encontramos lo que se puede hacer solo y lo ponemos en marcha. Tus clientes reciben respuesta a cualquier hora, la información se actualiza sola y tú recibes los números de tu negocio sin pedirlos. Nosotros lo dejamos funcionando, capacitamos a tu equipo y lo mantenemos.",
    benefits: [
      {
        title: "Recuperas horas cada semana",
        description:
          "Lo que hoy alguien hace a mano todos los días pasa a hacerse solo. Tu equipo se dedica a atender clientes y vender.",
        icon: "Zap",
      },
      {
        title: "Tus clientes no esperan",
        description:
          "Un asistente con inteligencia artificial responde las preguntas frecuentes al instante, de día o de noche, y te pasa a ti los casos que necesitan una persona.",
        icon: "Bot",
      },
      {
        title: "Menos olvidos y errores",
        description:
          "Recordatorios de pago, seguimiento de pedidos y registro de datos sin depender de que alguien se acuerde.",
        icon: "ShieldCheck",
      },
      {
        title: "Nosotros nos encargamos",
        description:
          "No tienes que saber de tecnología. Diseñamos, ponemos en marcha y mantenemos cada automatización, y le enseñamos a tu equipo a aprovecharla.",
        icon: "Users",
      },
    ],
    useCases: [
      {
        title: "Me escriben todo el día por WhatsApp",
        description:
          "Un asistente responde precios, horarios y preguntas frecuentes, toma los datos del cliente y te avisa cuando hay una venta lista para cerrar.",
      },
      {
        title: "Copiamos los mismos datos en varios lugares",
        description:
          "Tus ventas, tu inventario y tus hojas de cálculo se actualizan entre sí, sin que nadie tenga que volver a escribir la información.",
      },
      {
        title: "Quiero saber cómo va mi negocio sin pedirlo",
        description:
          "Recibe cada mañana o cada semana un resumen de ventas, pagos pendientes y stock, directo en tu correo o WhatsApp.",
      },
      {
        title: "Recibimos muchos correos y documentos",
        description:
          "Los correos, pedidos y formularios se leen, se ordenan y se registran solos, para que nada se pierda.",
      },
    ],
    faq: [
      {
        question: "¿Qué tareas de mi negocio se pueden automatizar?",
        answer:
          "Casi cualquier tarea repetitiva: responder preguntas frecuentes, registrar pedidos, enviar recordatorios, pasar datos de un lugar a otro o preparar reportes. En una primera conversación te decimos cuáles conviene automatizar primero.",
      },
      {
        question: "¿La inteligencia artificial va a reemplazar a mi equipo?",
        answer:
          "No. Se encarga de lo repetitivo para que tu equipo tenga más tiempo para atender a los clientes y vender. Las decisiones importantes siguen en manos de una persona.",
      },
      {
        question: "¿Funciona con lo que ya uso?",
        answer:
          "En la mayoría de los casos, sí: WhatsApp, correo, hojas de cálculo y los sistemas que ya tienes. Si algo no se puede conectar, te proponemos otra forma de hacerlo.",
      },
      {
        question: "¿Incluye capacitación y mantenimiento?",
        answer:
          "Sí. Capacitamos a tu equipo cuando lo ponemos en marcha. El mantenimiento se contrata aparte y cubre ajustes, revisión de que todo funcione y corrección de errores.",
      },
    ],
  },
  {
    id: "plataformas-educativas",
    title: "Plataformas educativas y aulas virtuales",
    description:
      "Tus clases, tareas, notas y pagos en un solo lugar, para que docentes, alumnos y padres estén siempre al día.",
    features: [
      "Aula virtual con clases, tareas y exámenes",
      "Notas, asistencia y matrículas sin papeleo",
      "Cobro de pensiones y mensualidades ordenado",
      "Funciona en celular y computadora",
      "Nosotros la implementamos y capacitamos a tus docentes",
    ],
    icon: "GraduationCap",
    directAnswer: "Te entregamos una plataforma para enseñar y administrar tu colegio, instituto o academia: aula virtual con clases, tareas y exámenes, y control de matrículas, notas, asistencia y pagos. Nosotros la ponemos en marcha, cargamos tus datos y capacitamos a tus docentes.",
    href: "/servicios/plataformas-educativas",
    image: "/images/stock/plataformas-virtuales.webp",
    heroImage: "/images/stock/plataformas-virtuales.webp",
    longDescription:
      "Cuando las tareas llegan por WhatsApp, las notas viven en hojas de cálculo y los pagos se controlan en un cuaderno, todos pierden tiempo y algo siempre se escapa. Reunimos todo en una sola plataforma con el nombre y el logo de tu institución: los alumnos encuentran sus clases y tareas, los docentes califican en un solo lugar, los padres ven el avance de sus hijos y la administración controla matrículas y pagos. Nosotros la dejamos funcionando, cargamos la información y enseñamos a todos a usarla. Si se hace a medida, queda como propiedad de tu institución.",
    benefits: [
      {
        title: "Todo en un solo lugar",
        description:
          "Clases, materiales, tareas, notas y pagos juntos, en vez de grupos de WhatsApp, correos y hojas de cálculo sueltas.",
        icon: "BookOpen",
      },
      {
        title: "Padres y alumnos informados",
        description:
          "Cada alumno ve sus tareas y notas, y los padres pueden seguir el avance de sus hijos sin tener que preguntar.",
        icon: "Users",
      },
      {
        title: "Menos trabajo administrativo",
        description:
          "Matrículas, asistencia, libretas y control de pensiones sin papeleo y sin cuadrar datos a mano.",
        icon: "Zap",
      },
      {
        title: "Con la imagen de tu institución",
        description:
          "La plataforma lleva tu nombre, tu logo y tus colores, y tu propia dirección web.",
        icon: "Globe",
      },
    ],
    useCases: [
      {
        title: "Tengo un colegio",
        description:
          "Aula virtual para clases y tareas, más matrículas, notas, asistencia y pensiones, con acceso para padres de familia.",
      },
      {
        title: "Tengo un instituto o una academia",
        description:
          "Cursos presenciales, virtuales o mixtos, con exámenes, certificados y cobro de mensualidades.",
      },
      {
        title: "Quiero capacitar a mi personal",
        description:
          "Cursos de inducción y formación para tus trabajadores, sabiendo quién terminó cada curso y cómo le fue.",
      },
      {
        title: "Quiero vender mis cursos por internet",
        description:
          "Tu propia plataforma para vender cursos: el alumno paga en línea y recibe su acceso al instante.",
      },
    ],
    faq: [
      {
        question: "¿Necesito tener un área de sistemas para usarla?",
        answer:
          "No. Nosotros la instalamos, la configuramos y la mantenemos. Tus docentes y tu personal solo necesitan aprender a usarla, y para eso los capacitamos.",
      },
      {
        question: "¿Pueden cargar a mis alumnos y cursos actuales?",
        answer:
          "Sí. Pasamos la información de tus alumnos, docentes y cursos desde tus archivos actuales para que no empieces de cero.",
      },
      {
        question: "¿Puedo tener solo el aula virtual o solo la parte administrativa?",
        answer:
          "Sí. Puedes empezar con el aula virtual, con la gestión de matrículas, notas y pagos, o con ambas juntas.",
      },
      {
        question: "¿La plataforma es mía? ¿Hay que pagar mantenimiento?",
        answer:
          "Si se hace a medida, queda como propiedad de tu institución. El mantenimiento se paga aparte e incluye actualizaciones, copias de seguridad y corrección de errores. Las condiciones quedan por escrito en la propuesta.",
      },
    ],
  },
  {
    id: "seo",
    title: "Posicionamiento SEO y visibilidad en Google",
    description:
      "Que tus clientes te encuentren en Google cuando buscan lo que vendes, y no a tu competencia.",
    features: [
      "Aparece cuando tus clientes buscan lo que ofreces",
      "Más visitas a tu web sin pagar por cada clic",
      "Tu negocio visible en Google Maps",
      "Contenido que responde lo que tus clientes preguntan",
      "Un informe claro cada mes de cómo vas",
    ],
    icon: "Search",
    directAnswer: "Hacemos que tu empresa aparezca en Google cuando tus clientes buscan lo que vendes. Revisamos tu página, la mejoramos, creamos contenido que responde lo que tus clientes preguntan y te mostramos cada mes, con datos de Google, cuántas personas te encontraron.",
    href: "/servicios/seo",
    image: "/images/stock/paginas-web.webp",
    heroImage: "/images/stock/paginas-web.webp",
    longDescription:
      "Tener una página web no sirve de mucho si nadie la encuentra. Cada día hay personas buscando en Google lo que tú vendes, y si no apareces, llegan a tu competencia. Averiguamos qué buscan tus clientes, mejoramos tu página para que Google la entienda y la muestre, y publicamos contenido que responde sus preguntas. Cada mes te mostramos, con los datos del propio Google, cuántas personas vieron tu empresa y cuántas entraron a tu web. Es el mismo trabajo que hacemos con nuestro propio sitio.",
    benefits: [
      {
        title: "Te encuentran quienes ya quieren comprar",
        description:
          "Quien busca en Google lo que vendes ya tiene la necesidad. Aparecer en ese momento es la mejor forma de conseguir clientes nuevos.",
        icon: "Search",
      },
      {
        title: "Visitas que no pagas una por una",
        description:
          "A diferencia de un anuncio, una página bien posicionada sigue trayendo visitas mes a mes sin que pagues por cada clic.",
        icon: "TrendingUp",
      },
      {
        title: "También en las respuestas de la inteligencia artificial",
        description:
          "Preparamos tu contenido para que tu empresa también pueda aparecer cuando alguien le pregunta a un asistente de inteligencia artificial.",
        icon: "Bot",
      },
      {
        title: "Sabes exactamente qué se hizo",
        description:
          "Cada mes recibes un informe simple: cuántas personas te vieron, cuántas entraron a tu web y qué hicimos para lograrlo.",
        icon: "BarChart3",
      },
    ],
    useCases: [
      {
        title: "Tengo página web pero nadie me encuentra",
        description:
          "Revisamos qué le impide a Google mostrar tu página y lo corregimos, para que empiece a aparecer en las búsquedas.",
      },
      {
        title: "Quiero que me encuentren en mi ciudad",
        description:
          "Mejoramos tu ficha de Google Maps y tu página para que aparezcas cuando alguien de tu ciudad busca lo que ofreces.",
      },
      {
        title: "Mi competencia aparece y yo no",
        description:
          "Analizamos qué están haciendo bien y creamos el contenido que tu empresa necesita para competir.",
      },
      {
        title: "Quiero saber si mi web está funcionando",
        description:
          "Te mostramos con datos reales cuántas personas te encuentran, por qué búsquedas y qué páginas visitan.",
      },
    ],
    faq: [
      {
        question: "¿En cuánto tiempo veo resultados?",
        answer:
          "El SEO es un trabajo de mediano plazo. Los primeros cambios suelen notarse en algunas semanas y el crecimiento sostenido en varios meses, según tu rubro y cómo está tu página hoy.",
      },
      {
        question: "¿Me garantizan el primer lugar en Google?",
        answer:
          "Nadie puede garantizarlo, porque es Google quien decide el orden. Si alguien te lo promete, desconfía. Lo que sí te garantizamos es un trabajo constante y un informe mensual que muestra cómo avanzas.",
      },
      {
        question: "¿Sirve si mi página la hizo otra empresa?",
        answer:
          "Sí. Empezamos revisando tu página actual y te decimos qué se puede mejorar y qué convendría rehacer.",
      },
      {
        question: "¿Qué recibo cada mes?",
        answer:
          "Un informe simple con cuántas personas vieron tu empresa en Google, cuántas entraron a tu web, por qué búsquedas te encontraron, qué hicimos ese mes y qué haremos el siguiente.",
      },
    ],
  },
  {
    id: "correo-corporativo",
    title: "Correo corporativo con tu dominio",
    description:
      "Correos con el nombre de tu empresa que inspiran confianza y llegan a la bandeja de entrada, sin que tengas que configurar nada.",
    features: [
      "Correos como ventas@tuempresa.com",
      "Nos encargamos de comprar tu dominio",
      "Pasamos tus correos antiguos sin perder nada",
      "Listo en tu celular y tu computadora",
      "Tus mensajes no caen en spam",
    ],
    icon: "Mail",
    directAnswer: "Te damos correos con el nombre de tu empresa, como ventas@tuempresa.com. Compramos tu dominio, creamos las cuentas de tu equipo, pasamos tus correos antiguos y los dejamos funcionando en tu celular y tu computadora. Tú no configuras nada.",
    href: "/servicios/correo-corporativo",
    image: "/images/stock/telecomunicaciones.webp",
    heroImage: "/images/stock/telecomunicaciones.webp",
    longDescription:
      "Un cliente confía más en un correo de ventas@tuempresa.com que en uno de una cuenta gratuita. Además, si un trabajador se va, la cuenta y sus mensajes siguen siendo de tu empresa. Nos encargamos de todo: compramos tu dominio, creamos las cuentas de tu equipo, configuramos todo para que tus correos lleguen a la bandeja de entrada y no a spam, pasamos los mensajes de tus cuentas anteriores y dejamos el correo listo en cada celular y computadora. Si tu empresa tiene muchas cuentas o quiere más control, también podemos montarte un servidor de correo propio y administrarlo por ti.",
    benefits: [
      {
        title: "Tus clientes confían más",
        description:
          "Cada correo que envías lleva el nombre de tu empresa. Se ve profesional y tus clientes saben que eres tú.",
        icon: "Globe",
      },
      {
        title: "Tus correos sí llegan",
        description:
          "Dejamos todo configurado para que tus mensajes lleguen a la bandeja de entrada y para que nadie pueda enviar correos haciéndose pasar por tu empresa.",
        icon: "ShieldCheck",
      },
      {
        title: "No pierdes nada",
        description:
          "Pasamos tus correos, carpetas y contactos anteriores a las cuentas nuevas, para que sigas trabajando como si nada.",
        icon: "Database",
      },
      {
        title: "Tú no configuras nada",
        description:
          "Dominio, cuentas, celulares, computadoras y soporte a cargo de nuestro equipo. Solo nos dices qué cuentas necesitas.",
        icon: "Users",
      },
    ],
    useCases: [
      {
        title: "Estoy empezando mi negocio",
        description:
          "Elegimos y compramos tu dominio y creamos tus primeros correos con el nombre de tu empresa.",
      },
      {
        title: "Hoy uso cuentas gratuitas",
        description:
          "Pasamos a tu equipo de cuentas personales a correos de la empresa, con todos sus mensajes anteriores.",
      },
      {
        title: "Mis correos llegan a spam",
        description:
          "Revisamos y corregimos la configuración de tu dominio para que tus mensajes lleguen a la bandeja de entrada.",
      },
      {
        title: "Tenemos muchas cuentas",
        description:
          "Un servidor de correo propio para tu empresa, instalado y administrado por nosotros, con más espacio y más control sobre tu información.",
      },
    ],
    faq: [
      {
        question: "¿Incluye la compra del dominio?",
        answer:
          "Sí. Te ayudamos a elegir el nombre, lo compramos y lo dejamos listo para tu correo y tu página web.",
      },
      {
        question: "¿Pierdo los correos que tengo ahora?",
        answer:
          "No. Pasamos los correos, carpetas y contactos de tus cuentas anteriores, incluidas las gratuitas, a tus cuentas nuevas.",
      },
      {
        question: "¿Por qué mis correos llegan a spam?",
        answer:
          "Casi siempre es porque el dominio no está bien configurado. Es una de las cosas que dejamos resueltas en cada implementación.",
      },
      {
        question: "¿Qué pasa si necesito más cuentas después?",
        answer:
          "Nos avisas y las creamos. También te ayudamos a dar de baja cuentas, resolver problemas de envío y configurar equipos nuevos. Las condiciones del soporte quedan por escrito en la propuesta.",
      },
    ],
  },
  {
    id: "consultoria-tecnologica",
    title: "Consultoría tecnológica para empresas",
    description:
      "Te ayudamos a decidir qué tecnología necesita tu empresa, cuánto invertir y por dónde empezar, antes de gastar de más.",
    features: [
      "Diagnóstico de cómo usa hoy la tecnología tu empresa",
      "Un plan claro de qué hacer primero y qué después",
      "Ayuda para elegir sistemas y proveedores",
      "Conexión entre los sistemas que ya tienes",
      "Acompañamiento hasta que el plan esté en marcha",
    ],
    icon: "Lightbulb",
    directAnswer: "Revisamos cómo usa la tecnología tu empresa, detectamos qué te está frenando y te entregamos un plan claro: qué sistemas necesitas, en qué orden implementarlos y cuánto invertir. Si lo deseas, también lo ejecutamos por ti.",
    href: "/servicios/consultoria-tecnologica",
    image: "/images/stock/plataformas-virtuales.webp",
    heroImage: "/images/stock/plataformas-virtuales.webp",
    longDescription:
      "Muchas empresas compran programas que no usan, pagan por funciones que no necesitan o tienen sistemas que no se conectan entre sí. Antes de invertir, conviene saber qué necesitas de verdad. Conversamos con tu equipo, revisamos tus procesos y tus herramientas actuales, y te entregamos un plan en lenguaje claro: qué conviene mejorar, qué conviene cambiar, en qué orden y con qué presupuesto. Después puedes ejecutarlo con nosotros o con quien elijas.",
    benefits: [
      {
        title: "Inviertes en lo que sí necesitas",
        description:
          "Evitas comprar sistemas que no encajan con tu negocio o pagar por más de lo que vas a usar.",
        icon: "TrendingUp",
      },
      {
        title: "Un plan, no solo opiniones",
        description:
          "Recibes un documento claro con prioridades, plazos y presupuesto estimado para cada paso.",
        icon: "FileCheck",
      },
      {
        title: "Tus sistemas trabajan juntos",
        description:
          "Te mostramos cómo conectar lo que ya tienes para que la información no se duplique ni se pierda.",
        icon: "Workflow",
      },
      {
        title: "Una mirada desde fuera",
        description:
          "Vemos lo que el día a día no deja ver y te lo explicamos sin tecnicismos, para que tomes la decisión.",
        icon: "Users",
      },
    ],
    useCases: [
      {
        title: "No sé por dónde empezar a digitalizar",
        description:
          "Revisamos tu negocio y te decimos qué digitalizar primero para ver resultados pronto.",
      },
      {
        title: "Tengo que elegir un sistema",
        description:
          "Comparamos las opciones que tienes, te decimos cuál encaja mejor y qué preguntas hacerle a cada proveedor.",
      },
      {
        title: "Tengo muchos programas que no se conectan",
        description:
          "Diseñamos cómo integrarlos para que la información fluya entre ellos y tu equipo deje de copiar datos.",
      },
      {
        title: "Mi empresa está creciendo",
        description:
          "Preparamos un plan de tecnología que acompañe ese crecimiento: nuevas sedes, más personal y más clientes.",
      },
    ],
    faq: [
      {
        question: "¿Qué recibo al terminar la consultoría?",
        answer:
          "Un diagnóstico de la situación actual y un plan con las acciones recomendadas, su orden y un presupuesto estimado, explicado en lenguaje claro.",
      },
      {
        question: "¿Estoy obligado a contratarles la implementación?",
        answer:
          "No. El plan es tuyo y puedes ejecutarlo con quien prefieras. Si quieres que lo hagamos nosotros, te enviamos una propuesta aparte.",
      },
      {
        question: "¿Sirve para empresas pequeñas?",
        answer:
          "Sí. Una buena decisión de tecnología a tiempo ahorra dinero en empresas de cualquier tamaño, y el alcance de la consultoría se ajusta a tu negocio.",
      },
    ],
  },
  {
    id: "datos-e-ia",
    title: "Análisis de datos e inteligencia artificial",
    description:
      "Convierte la información que ya tiene tu empresa en decisiones: reportes claros, tendencias y soluciones con inteligencia artificial.",
    features: [
      "Tus números del negocio en reportes claros",
      "Paneles que se actualizan solos",
      "Detección de tendencias en tus ventas y clientes",
      "Soluciones con inteligencia artificial para tu negocio",
      "Nosotros lo implementamos y lo mantenemos",
    ],
    icon: "BarChart3",
    directAnswer: "Ordenamos la información que tu empresa ya genera, como ventas, clientes e inventario, y la convertimos en reportes y paneles fáciles de leer. También creamos soluciones con inteligencia artificial que ayudan a tu equipo a decidir y a trabajar mejor.",
    href: "/servicios/datos-e-ia",
    image: "/images/stock/plataformas-virtuales.webp",
    heroImage: "/images/stock/plataformas-virtuales.webp",
    longDescription:
      "Tu empresa produce datos todos los días: cada venta, cada cliente, cada pedido. Pero si están repartidos en varios sistemas y hojas de cálculo, es difícil sacar conclusiones. Reunimos esa información, la ordenamos y te la mostramos en reportes y paneles que entiendes de un vistazo. Cuando tiene sentido, vamos un paso más allá con inteligencia artificial: soluciones que analizan tu información y ayudan a tu equipo a decidir. Nos encargamos de todo, desde la puesta en marcha hasta el mantenimiento.",
    benefits: [
      {
        title: "Decides con datos, no a ojo",
        description:
          "Sabes qué productos, clientes y meses te dejan más, y dónde estás perdiendo dinero.",
        icon: "BarChart3",
      },
      {
        title: "Reportes sin armarlos a mano",
        description:
          "Los paneles se actualizan solos con la información de tus sistemas. Se acabó juntar datos de varios archivos.",
        icon: "Zap",
      },
      {
        title: "Ves venir los cambios",
        description:
          "Identificas tendencias en tus ventas y en el comportamiento de tus clientes para actuar a tiempo.",
        icon: "TrendingUp",
      },
      {
        title: "Inteligencia artificial útil",
        description:
          "Aplicamos inteligencia artificial donde de verdad aporta a tu negocio, no como adorno.",
        icon: "Bot",
      },
    ],
    useCases: [
      {
        title: "Quiero ver mis números en un solo lugar",
        description:
          "Un panel con tus ventas, cobranzas, inventario y metas, siempre al día y accesible desde cualquier lugar.",
      },
      {
        title: "Tengo datos repartidos en varios sistemas",
        description:
          "Reunimos y ordenamos la información de tus sistemas y hojas de cálculo para que puedas analizarla junta.",
      },
      {
        title: "Quiero entender mejor a mis clientes",
        description:
          "Analizamos qué compran, cada cuánto y qué tienen en común tus mejores clientes.",
      },
      {
        title: "Quiero aplicar inteligencia artificial en mi empresa",
        description:
          "Evaluamos dónde puede ayudarte de verdad y desarrollamos la solución adecuada para tu negocio.",
      },
    ],
    faq: [
      {
        question: "¿Necesito tener muchos datos para empezar?",
        answer:
          "No. Basta con la información que ya generas, como tus ventas o tus clientes. Revisamos lo que tienes y te decimos qué se puede obtener de ello.",
      },
      {
        question: "¿Tengo que saber de tecnología para usar los reportes?",
        answer:
          "No. Los diseñamos para que se entiendan de un vistazo, y capacitamos a tu equipo para usarlos.",
      },
      {
        question: "¿Mi información estará segura?",
        answer:
          "Sí. Trabajamos con accesos controlados y solo las personas que tú autorices pueden ver la información.",
      },
    ],
  },
  {
    id: "web",
    title: "Páginas web y presencia en Google",
    description:
      "Una página web que da confianza, se ve bien en el celular y te trae clientes desde Google.",
    features: [
      "Un diseño que refleja la calidad de tu empresa",
      "Preparada para que te encuentren en Google",
      "Se ve bien en celulares, tabletas y computadoras",
      "Clientes que te escriben directo desde tu web",
      "Puedes actualizar tus textos y fotos tú mismo",
    ],
    icon: "Globe",
    directAnswer: "Creamos páginas web para empresas que quieren verse profesionales y conseguir clientes por internet. Tu web queda lista para aparecer en Google, se ve bien en cualquier celular y facilita que tus clientes te contacten. El precio depende de cuántas páginas y funciones necesites.",
    href: "/servicios/web",
    image: "/images/stock/paginas-web.webp",
    heroImage: "/images/stock/paginas-web.webp",
    longDescription:
      "Tu página web suele ser lo primero que un cliente ve de tu empresa. Si se ve anticuada, carga lento o no aparece en Google, ese cliente se va con otro. Diseñamos tu web para que transmita confianza, cargue rápido, se vea bien en el celular y lleve a tus visitantes a escribirte o llamarte. La dejamos preparada para Google desde el primer día y te enseñamos a actualizarla.",
    benefits: [
      {
        title: "Trabaja por ti todo el día",
        description:
          "Tu web presenta tu empresa y recibe consultas incluso cuando tu oficina está cerrada.",
        icon: "Globe",
      },
      {
        title: "Te encuentran en Google",
        description:
          "La construimos para que Google la entienda y la muestre cuando tus clientes buscan lo que ofreces.",
        icon: "Search",
      },
      {
        title: "Perfecta en el celular",
        description:
          "Gran parte de tus clientes te visitará desde su teléfono. Tu web se ve y funciona bien en cualquier pantalla.",
        icon: "Smartphone",
      },
      {
        title: "Visitas que se vuelven clientes",
        description:
          "Botones de WhatsApp, formularios y llamados claros para que quien entra a tu web te contacte.",
        icon: "BarChart3",
      },
    ],
    useCases: [
      {
        title: "Mi empresa todavía no tiene web",
        description:
          "Una página profesional que presenta tu empresa, tus servicios y tu equipo, y genera confianza desde el primer vistazo.",
      },
      {
        title: "Quiero promocionar un servicio o producto",
        description:
          "Una página enfocada en una sola oferta, pensada para que el visitante pida información o compre.",
      },
      {
        title: "Quiero mostrar mi trabajo",
        description:
          "Un sitio para profesionales, estudios e instituciones que necesitan mostrar sus proyectos y trayectoria.",
      },
      {
        title: "Quiero publicar artículos",
        description:
          "Un blog que responde las preguntas de tus clientes y atrae visitas desde Google mes a mes.",
      },
    ],
    faq: [
      {
        question: "¿Cuánto tarda en estar lista mi página web?",
        answer:
          "Depende de cuántas páginas y funciones necesites. Te damos el plazo exacto en la propuesta, antes de empezar.",
      },
      {
        question: "¿Puedo actualizar el contenido yo mismo?",
        answer:
          "Sí. Puedes cambiar textos, fotos y publicar artículos desde un panel sencillo, sin saber de programación.",
      },
      {
        question: "¿Mi web aparecerá en Google?",
        answer:
          "La dejamos preparada para que Google la encuentre y la entienda desde el primer día. Si quieres crecer en búsquedas de forma constante, también ofrecemos posicionamiento SEO mensual.",
      },
      {
        question: "¿Incluye dominio y hosting?",
        answer:
          "Te ayudamos a elegir y configurar tu dominio y el lugar donde se publicará tu web, según lo que necesites y tu presupuesto.",
      },
    ],
  },
  {
    id: "telecomunicaciones",
    title: "Redes y comunicaciones empresariales",
    description:
      "Internet, WiFi y comunicaciones que no se caen, para que tu empresa trabaje sin interrupciones.",
    features: [
      "WiFi estable en toda tu oficina",
      "Tu equipo conectado aunque trabaje desde casa",
      "Llamadas y videollamadas para tu empresa",
      "Avisos antes de que una falla te detenga",
      "Revisión de tu red actual y plan de mejora",
    ],
    icon: "Network",
    directAnswer: "Diseñamos e instalamos la red de tu oficina, el WiFi, el acceso remoto para tu equipo y las comunicaciones de voz y video, para empresas con una o varias sedes. Empezamos revisando tu red actual y te proponemos qué mejorar.",
    href: "/servicios/telecomunicaciones",
    image: "/images/stock/telecomunicaciones.webp",
    heroImage: "/images/stock/telecomunicaciones.webp",
    longDescription:
      "Cuando el internet se cae o el WiFi no llega a todas las oficinas, tu equipo deja de trabajar y tus clientes esperan. Revisamos cómo está tu red hoy, te explicamos qué está fallando y la dejamos funcionando como debe: WiFi que cubre todos tus espacios, conexión segura para quienes trabajan fuera de la oficina, telefonía y videollamadas para tu empresa, y vigilancia de la red para detectar problemas a tiempo.",
    benefits: [
      {
        title: "Una conexión en la que puedes confiar",
        description:
          "Una red bien diseñada que reduce las caídas y la lentitud que hoy frenan a tu equipo.",
        icon: "Wifi",
      },
      {
        title: "Tu equipo conectado desde donde esté",
        description:
          "Quienes trabajan desde casa o desde otra sede acceden a los sistemas de la empresa de forma segura.",
        icon: "Phone",
      },
      {
        title: "Tu red protegida",
        description:
          "Configuramos tu red para que solo entren quienes deben y tu información no quede expuesta.",
        icon: "Shield",
      },
      {
        title: "Problemas resueltos a tiempo",
        description:
          "Vigilamos tu red para detectar fallas y saturaciones antes de que afecten tu trabajo.",
        icon: "Server",
      },
    ],
    useCases: [
      {
        title: "El WiFi no llega a toda la oficina",
        description:
          "Diseñamos e instalamos la red y los puntos de acceso para que tengas buena señal en todos tus espacios.",
      },
      {
        title: "Parte de mi equipo trabaja desde casa",
        description:
          "Configuramos un acceso seguro para que trabajen con los sistemas de la empresa como si estuvieran en la oficina.",
      },
      {
        title: "Quiero telefonía para mi empresa",
        description:
          "Telefonía por internet y videollamadas para tu empresa, con anexos para cada área.",
      },
      {
        title: "Tengo varias sedes",
        description:
          "Conectamos tus sedes entre sí para que compartan sistemas e información de forma segura.",
      },
    ],
    faq: [
      {
        question: "¿Pueden mejorar la red que ya tengo?",
        answer:
          "Sí. Revisamos tu red actual, te decimos qué mejorar y te proponemos un plan sin necesidad de cambiar todo desde cero.",
      },
      {
        question: "¿Cuánto tarda la implementación?",
        answer:
          "Depende del tamaño de tu oficina y de lo que haya que instalar. Después de revisar tu red te damos el plazo exacto en la propuesta.",
      },
      {
        question: "¿Ofrecen soporte después de la instalación?",
        answer:
          "Sí. Tenemos planes de soporte y mantenimiento cuyas condiciones quedan por escrito en la propuesta.",
      },
      {
        question: "¿Trabajan con empresas pequeñas?",
        answer:
          "Sí. Adaptamos la solución al tamaño y al presupuesto de cada empresa.",
      },
    ],
  },
  {
    id: "ciberseguridad",
    title: "Ciberseguridad para empresas",
    description:
      "Protege la información de tu empresa y de tus clientes antes de que un ataque o un error te cueste caro.",
    features: [
      "Revisión de dónde está expuesta tu empresa",
      "Tu información protegida y respaldada",
      "Un plan para actuar si algo pasa",
      "Tu equipo preparado para no caer en engaños",
      "Un plan de mejora con prioridades claras",
    ],
    icon: "ShieldCheck",
    directAnswer: "Protegemos la información y los sistemas de tu empresa: revisamos dónde estás expuesto, protegemos y respaldamos tus datos, preparamos un plan por si ocurre un ataque y capacitamos a tu equipo para que no caiga en engaños. Empezamos con una evaluación y un plan priorizado.",
    href: "/servicios/ciberseguridad",
    image: "/images/stock/ciberseguridad.webp",
    heroImage: "/images/stock/ciberseguridad.webp",
    longDescription:
      "Un correo falso, una contraseña débil o un archivo infectado pueden dejar a tu empresa sin acceso a su información o exponer los datos de tus clientes. No hace falta ser una gran empresa para ser un blanco. Revisamos dónde está expuesta tu empresa, te explicamos los riesgos sin tecnicismos y los corregimos en orden de importancia. Protegemos y respaldamos tu información, dejamos listo un plan por si algo ocurre y enseñamos a tu equipo a reconocer los engaños más comunes.",
    benefits: [
      {
        title: "Tu información a salvo",
        description:
          "Controlamos quién accede a qué y protegemos los datos importantes de tu empresa y de tus clientes.",
        icon: "ShieldCheck",
      },
      {
        title: "Cumples la ley",
        description:
          "Te ayudamos a cumplir con la Ley de Protección de Datos Personales y a cuidar la confianza de tus clientes.",
        icon: "FileCheck",
      },
      {
        title: "Detectas los problemas a tiempo",
        description:
          "Vigilamos tus sistemas para detectar actividad extraña y actuar antes de que cause daño.",
        icon: "Eye",
      },
      {
        title: "Tu equipo como primera defensa",
        description:
          "Capacitamos a tu personal para reconocer correos falsos, enlaces peligrosos y otros engaños.",
        icon: "GraduationCap",
      },
    ],
    useCases: [
      {
        title: "No sé qué tan protegida está mi empresa",
        description:
          "Revisamos tus sistemas, tu red y tu página web, y te entregamos un informe con los riesgos ordenados por importancia.",
      },
      {
        title: "Tengo miedo de perder mi información",
        description:
          "Protegemos tus datos y configuramos copias de seguridad para que puedas recuperarlos si algo falla.",
      },
      {
        title: "¿Qué hago si sufro un ataque?",
        description:
          "Preparamos un plan con los pasos a seguir para recuperar tus sistemas y reducir el daño.",
      },
      {
        title: "Mi equipo recibe correos sospechosos",
        description:
          "Talleres prácticos para que tu personal sepa reconocer los engaños y cómo reportarlos.",
      },
    ],
    faq: [
      {
        question: "¿Mi empresa es lo suficientemente grande para necesitar ciberseguridad?",
        answer:
          "Sí. Toda empresa que guarda información en computadoras, correos o sistemas puede ser atacada, sin importar su tamaño. Las pequeñas suelen estar menos protegidas.",
      },
      {
        question: "¿Qué recibo después de la revisión?",
        answer:
          "Un informe en lenguaje claro con los riesgos encontrados, ordenados por importancia, y las acciones recomendadas para corregir cada uno.",
      },
      {
        question: "¿Cómo protegen mi empresa contra el secuestro de datos?",
        answer:
          "Combinamos varias medidas: copias de seguridad, protección de los equipos, separación de la red y un plan de recuperación para volver a trabajar lo antes posible.",
      },
      {
        question: "¿Ofrecen monitoreo continuo?",
        answer:
          "Sí. Podemos vigilar tus sistemas de forma continua y avisarte ante cualquier actividad sospechosa. Las condiciones del servicio quedan por escrito en la propuesta.",
      },
    ],
  },
];

export const STARTING_PRICE = "S/ 250";

export const SUPPORT_BLOCK = {
  title: "Más soluciones para tu empresa",
  description: "Todo lo que tu empresa necesita para trabajar mejor y hacerse visible en internet, con un solo equipo a cargo.",
};

export const HOW_WE_WORK = [
  { step: 1, title: "Contacto y entendimiento", description: "Escuchamos tu proyecto y necesidades." },
  { step: 2, title: "Propuesta y cotización", description: "Te presentamos un plan claro y sin compromiso." },
  { step: 3, title: "Diseño y desarrollo", description: "Construimos la solución con calidad técnica." },
  { step: 4, title: "Pruebas y entrega", description: "Validamos que todo funcione antes de lanzar." },
  { step: 5, title: "Soporte y mantenimiento", description: "Te acompañamos después de la entrega." },
];
