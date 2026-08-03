// Configuración de Emojis Global
const EMOJIS = Object.freeze({
    FELIZ: { webp: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f600/512.webp", gif: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f600/512.gif", alt: "feliz" },
    NEUTRO: { webp: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f610/512.webp", gif: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f610/512.gif", alt: "neutro" },
    TRISTE: { webp: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f641/512.webp", gif: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f641/512.gif", alt: "triste" }
});

// Cursos de Primaria
const CURSOS_CONFIG = Object.freeze([
    { id: "1", nombre: "Primero de Primaria", colorClaro: "#f97316", colorOscuro: "#ea580c", desc: "Mini computadoras y primeros pasos" },
    { id: "2", nombre: "Segundo de Primaria", colorClaro: "#22c55e", colorOscuro: "#16a34a", desc: "Robots creativos y GCompris" },
    { id: "3", nombre: "Tercero de Primaria", colorClaro: "#3b82f6", colorOscuro: "#2563eb", desc: "Estructuras simples y mecanografía" },
    { id: "4", nombre: "Cuarto de Primaria", colorClaro: "#a855f7", colorOscuro: "#9333ea", desc: "Robot móvil y planillas Excel" },
    { id: "5", nombre: "Quinto de Primaria", colorClaro: "#ec4899", colorOscuro: "#db2777", desc: "Arduino básico y sensores" },
    { id: "6", nombre: "Sexto de Primaria", colorClaro: "#14b8a6", colorOscuro: "#0d9488", desc: "Robótica avanzada y tecnología NyPIOs" }
]);

// Configuración específica de Contenidos por Grado (1° al 6°)
const CONTENIDO_POR_GRADO = Object.freeze({
    "1": {
        misionesInfo: [
            { emoji: "📄", titulo: "Herramientas de Agricultura y Cocina", desc: "Utilidad, precaución y uso adecuado en la vida cotidiana" },
            { emoji: "💿", titulo: "Teoría Básica de Robótica", desc: "Teoría básica de la robótica en nuestro entorno" },
            { emoji: "🚗", titulo: "Dibujos de Robótica en el Entorno", desc: "Expresión de la teoría básica de la robótica en dibujos como carrusel, teleférico, movilidades y bicicleta" },
            { emoji: "💡", titulo: "Herramientas y Materiales", desc: "Utilización pertinente para la elaboración de juguetes" }
        ],
        recursosTexto: "Herramientas recomendadas para primer año:",
        recursosLista: [
            "Guía didáctica de Sebran's ABC y Tux Paint.",
            "Manual impreso: <a href='https://www.youtube.com' target='_blank' rel='noopener'>Primeros pasos con el Mouse y el Teclado</a>"
        ],
        pendientes: [
            "Practicar el uso del ratón con juegos de arrastrar y soltar.",
            "Finalizar el dibujo libre guardado en la computadora."
        ]
    },
    "2": {
        misionesInfo: [
            { emoji: "🎨", titulo: "Dibujo y Diseño de Juguete Robot", desc: "Dibujo y diseño de juguete robot a mano alzada y/o digital (Paint)" },
            { emoji: "⌨️", titulo: "Nociones Básicas de Armado", desc: "Nociones básicas para el armado de un robot con materiales del contexto" },
            { emoji: "🧩", titulo: "Procesador de Textos Word", desc: "Opciones del procesador de textos Word (producción de textos) y crucigrama de valores" },
            { emoji: "🤖", titulo: "Correos Electrónicos y Carta", desc: "Correos electrónicos (Gmail, Hotmail y otros) y la carta" }
        ],
        recursosTexto: "Material de apoyo digital para segundo año:",
        recursosLista: [
            "Fichas de práctica en Microsoft Paint y GCompris.",
            "Video guía: <a href='https://www.youtube.com' target='_blank' rel='noopener'>Uso correcto de herramientas de dibujo</a>"
        ],
        pendientes: [
            "Completar los niveles básicos en el software educativo.",
            "Traer material reciclado para el armado en clase."
        ]
    },
    "3": {
        misionesInfo: [
            { emoji: "📝", titulo: "Dibujo y Diseño de Juguete Robot", desc: "Dibujo y diseño de juguete robot a mano alzada y/o digital (Paint)" },
            { emoji: "🧮", titulo: "Nociones Básicas de Armado", desc: "Nociones básicas para el armado de un robot con materiales del contexto" },
            { emoji: "🌐", titulo: "Procesador de Textos Word", desc: "Opciones del procesador de textos Word (producción de textos) con iniciales de nombre" },
            { emoji: "⚙️", titulo: "Correos Electrónicos y Carta", desc: "Correos electrónicos (Gmail, Hotmail y otros) y carta" }
        ],
        recursosTexto: "Recursos de aprendizaje para tercer año:",
        recursosLista: [
            "Plantillas de Microsoft Word para mecanografía básica.",
            "Tutorial: <a href='https://danielsalamancatm.github.io/DivMultTERCERO/' target='_blank' rel='noopener'>Multiplicación y División</a>"
        ],
        pendientes: [
            "Redactar una pequeña historia corta en el procesador de textos.",
            "Investigar sobre dispositivos de entrada y salida."
        ]
    },
    "4": {
        misionesInfo: [
            { emoji: "📊", titulo: "Componentes Electrónicos", desc: "Componentes electrónicos para la construcción de mecanismos (pequeños motores o transformadores)" },
            { emoji: "🕹️", titulo: "Diseño de Plano de Robot Móvil", desc: "Diseño físico y/o digital (Paint) del plano de construcción de un robot móvil" },
            { emoji: "🔋", titulo: "Juguete Robot Móvil y Energía", desc: "Juguete robot móvil y el empleo de fuentes de energía (pilas y/o baterías)" },
            { emoji: "📐", titulo: "Hoja de Cálculo Excel", desc: "Hoja de cálculo Excel: funciones básicas, combinación y operaciones con celdas, tablas y gráfico de barras" }
        ],
        recursosTexto: "Material técnico recomendado para cuarto año:",
        recursosLista: [
            "Guía práctica de fórmulas y celdas en hojas de cálculo.",
            "Enlace recomendado: <a href='https://www.youtube.com' target='_blank' rel='noopener'>Introducción a circuitos eléctricos escolares</a>"
        ],
        pendientes: [
            "Organizar datos de asistencia o calificaciones en Excel.",
            "Terminar el montaje del sistema hidráulico casero."
        ]
    },
    "5": {
        misionesInfo: [
            { emoji: "💻", titulo: "Componentes Electrónicos", desc: "Componentes electrónicos para la construcción de mecanismos (pequeños motores o transformadores)" },
            { emoji: "🤖", titulo: "Diseño de Plano de Robot Móvil", desc: "Diseño físico y/o digital (Paint) del plano de construcción de un robot móvil" },
            { emoji: "🔍", titulo: "Juguete Robot Móvil y Energía", desc: "Juguete robot móvil y el uso de fuentes de energía (pilas y/o baterías)" },
            { emoji: "♻️", titulo: "Hoja de Cálculo Excel", desc: "Hoja de cálculo Excel: funciones básicas, combinación y operaciones con celdas, tablas y gráfico de barras" }
        ],
        recursosTexto: "Recursos avanzados para quinto año:",
        recursosLista: [
            "Manual interactivo de presentaciones y transiciones.",
            "Video educativo: <a href='https://www.youtube.com' target='_blank' rel='noopener'>Funcionamiento de sensores y actuadores básicos</a>"
        ],
        pendientes: [
            "Finalizar la presentación sobre tecnología e historia.",
            "Probar la simulación del circuito en placa protoboard."
        ]
    },
    "6": {
        misionesInfo: [
            { emoji: "🦾", titulo: "Electrónica Básica para Robótica", desc: "Electrónica básica orientada a la robótica (componentes electrónicos en físico y/o simuladores)" },
            { emoji: "📱", titulo: "Robot Seguidor de Luz", desc: "Robot seguidor de luz con material del entorno y casos de prueba" },
            { emoji: "🌾", titulo: "Introducción a Arduino", desc: "Introducción al uso y las bondades del Arduino (físico y/o simulador), instalación del IDE Arduino" },
            { emoji: "📜", titulo: "Componentes de Arduino", desc: "Componentes del Arduino y su función (programación, identificación de pines de entrada, salida y alimentación)" }
        ],
        recursosTexto: "Casillero de superrecursos para sexto año:",
        recursosLista: [
            "Guía completa de robótica con elementos reciclados y sensores.",
            "Documental y tutorial: <a href='https://www.youtube.com' target='_blank' rel='noopener'>Creación de proyectos tecnológicos de alto impacto</a>"
        ],
        pendientes: [
            "Preparar la exposición de la feria tecnológica anual.",
            "Completar el reporte de desarrollo del prototipo final."
        ]
    }
});

// Base de datos de estudiantes organizada en los 12 paralelos (1A hasta 6B)
const ESTUDIANTES_POR_CURSO = Object.freeze({
    "1A": [
        { "id": 101, "nombre": "Camila Isabel Antezana Ayma", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 102, "nombre": "Sofía Madeleine Arce Chumacero", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 103, "nombre": "Abdiel Cadena Garcia", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 104, "nombre": "Walter Daniel Castedo Navia", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 105, "nombre": "Ingrid Claros Cadena", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 106, "nombre": "Salma Nicte Herbas Pardo", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 107, "nombre": "Hannia Keira Montaño Altamirano", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 108, "nombre": "Matteo Alexander Paco Pantigoso", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 109, "nombre": "Thiago Bairon Pelaez Nuñez", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 110, "nombre": "Nicol Scarlett Ramos Mamani", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 111, "nombre": "Gerard Daniel Saavedra Rios", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 112, "nombre": "Thais Damaris Vargas Montes", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 113, "nombre": "Michelle Annabeth Villarroel Manrique", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 114, "nombre": "Estela Vanessa Zubieta Ayca", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] }
        ],
    "1B": [
        { "id": 115, "nombre": "Thiago Bustillos Cabañas", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 116, "nombre": "Carlos Daniel Escalera Garcia", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 117, "nombre": "Eitan Matias Estrada Arevalo", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 118, "nombre": "Bayolet Mayde Fuentes Ferreira", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 119, "nombre": "Owen Enzo Gonzales Ignacio", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 120, "nombre": "Juan Pablo Said Laime Chambi", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 121, "nombre": "Amanda Diana Morales Foronda", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 122, "nombre": "Celeste Cielo Morales Gutierrez", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 123, "nombre": "Fatima Valeria Panozo Vargas", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 124, "nombre": "Neytan Ramos Lazarte", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 125, "nombre": "Carolina Villca Altamirano", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 126, "nombre": "Leah Margot Yampara Lopez", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 127, "nombre": "Pablo Hector", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] }
        ],
    "2A": [
        { "id": 201, "nombre": "Maximiliano Osahar Aguilar Mendez", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 202, "nombre": "August Anibal Balderas Mallon", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 203, "nombre": "Abdel Gael Burgos Ontiveros", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 204, "nombre": "Ana Kiara Cabrera Rios", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 205, "nombre": "Yusara Jasiel Caceres Jimenez", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 206, "nombre": "Andre Nicolas Carvajal Via", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 207, "nombre": "Bianca Valeria Carvallo Mamani", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 208, "nombre": "Genesis Choque Canaza", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 209, "nombre": "Adriana Valentina Copa Topoco", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 210, "nombre": "Isabel Arlet Flores Montaño", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 211, "nombre": "Demir Gabriel Galindo Gonzales", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 212, "nombre": "Paola Alessandra Garcia Rosa", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 213, "nombre": "Leonardo Andre Muñoz Camacho", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 214, "nombre": "Josue Bruno Paco Siles", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 215, "nombre": "Gadiel Santiago Quispe Villazante", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 216, "nombre": "Valery Samantha Salgado Honor", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 217, "nombre": "Nicol Tola Veliz", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 218, "nombre": "Emiliana Isabel Zarate Limachi", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 219, "nombre": "Ian Zurita Cuba", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] }
        ],
    "2B": [
        { "id": 220, "nombre": "Cristhian Andres Andia Arapi", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 221, "nombre": "Ezekiel Aquino Claure", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 222, "nombre": "Emily Barcaya Nina", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 223, "nombre": "Elizabeth Canaviri Lazaro", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 224, "nombre": "Deybit Bayron Fuentes Ferreira", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 225, "nombre": "Octavio Nicolas Garcia Capcha", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 226, "nombre": "Icker Aaron Heredia Tapia", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 227, "nombre": "Marcelo Alejandro Martinez Laura", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 228, "nombre": "Matias Mendez Tejada", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 229, "nombre": "Nani Roshel Moral Pardo", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 230, "nombre": "Arlette Catalina Ochoa", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 231, "nombre": "Duvalier James Peña Gallardo", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 232, "nombre": "Zulay Brianna Rojas Teran", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 233, "nombre": "Christopher", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] }
        ],
    "3A": [
        { "id": 301, "nombre": "Moises Aguilar Mamani", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 302, "nombre": "Micaela Vayoleth Aliaga Choque", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 303, "nombre": "Matias Yadiel Castellon Guizada", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 304, "nombre": "Luz Melody Castro Lujan", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 305, "nombre": "Diomer Flores Lopez", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 306, "nombre": "Paola Abigail Garcia Coca", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 307, "nombre": "Antonella Mireya Gonzales Alvarez", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 308, "nombre": "Trish Anette Montaño Altamirano", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 309, "nombre": "Danna Valentina Rojas Sejas", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 310, "nombre": "Guadalupe Sophia Rojas Vargas", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 311, "nombre": "Nicolas Robert Sandoval Colque", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 312, "nombre": "Brihana Linet Veizaga Villarroel", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 313, "nombre": "Arlet Charlotte Velarde Sandoval", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 314, "nombre": "Mariel Fernanda Zurita Bernabe", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 315, "nombre": "Valentina Monica Benavidez Amurrio", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] }
        ],
    "3B": [
        { "id": 316, "nombre": "Quetzaly Amira Balderrama Maldonado", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 317, "nombre": "Axel Misael Calla Flores", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 318, "nombre": "Angel Jhovani Carrasco Bautista", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 319, "nombre": "Valentina Wara Choquehuanca Salinas", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 320, "nombre": "Mia Rafaela Escobar Veliz", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 321, "nombre": "Tatiana Fernandez Choquevillca", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 322, "nombre": "Wilma Wara Galindo Gonzales", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 323, "nombre": "Ariana Antonela Machaca Espinoza", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 324, "nombre": "Thiago Anthuan Mamani Flores", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 325, "nombre": "Temari Valentina Martinez Laura", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 326, "nombre": "Jasmin Diana Paco Duran", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 327, "nombre": "Angela Shorgelis Padilla Villarroel", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 328, "nombre": "Esther Zoe Patiño Ramos", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 329, "nombre": "Gael Uzziel Ramirez Mendizabal", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 330, "nombre": "Rusell Anthony Ramos Lazarte", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 331, "nombre": "Carla Tola Veliz", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 332, "nombre": "Emma Valentina Toledo Garcia", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] }
        ],
    "4A": [
        { "id": 401, "nombre": "Brianna Ayelen Arteaga Agramont", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 402, "nombre": "Eidan Jafeth Balderrama Maconde", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 403, "nombre": "Nicolas Betancourt Rondano", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 404, "nombre": "Mateo Josue Betancur Mollo", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 405, "nombre": "Micaela Diana Cruz Veizaga", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 406, "nombre": "Nicole Angely Escalera Garcia", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 407, "nombre": "Eunice Tirza Escobar Leon", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 408, "nombre": "Marina Luz Galindo Gonzalez", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 409, "nombre": "Natchely Malory Huanca Ruiz", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 410, "nombre": "Gedeon Adriel Ramirez Mendizabal", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 411, "nombre": "Neymar Junior Rios Martinez", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 412, "nombre": "Matias Rojas Gallego", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 413, "nombre": "Jeyly Victoria Sanchez Taquichiri", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 414, "nombre": "Leonardo Michael Severiche Espinoza", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 415, "nombre": "Brenda Jazmin Troncoso Apaza", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 416, "nombre": "Adriana Villca Altamirano", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] }
        ],
    "4B": [
        { "id": 417, "nombre": "Aisha Naabela Choque", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 418, "nombre": "Valentina Keyko Condo Quenta", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 419, "nombre": "Brandon Williams Contreras Suyo", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 420, "nombre": "Fernanda Noelia Cuellar Delgadillo", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 421, "nombre": "Arami Fernanda Fernandez Soto", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 422, "nombre": "Axel Iker Flores Gomez", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 423, "nombre": "Kiara Alisson Gomez Parra", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 424, "nombre": "Mayte Gonzales Romero", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 425, "nombre": "Andy Fernando Gutierrez Flores", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 426, "nombre": "Mathias Herrera Velarde", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 427, "nombre": "Javier Paz Coria", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 428, "nombre": "Nolan Emanuel Quispe Villazante", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 429, "nombre": "Lyanna Rasguido Peredo", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 430, "nombre": "Nicolas Gualberto Sandoval Laura", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 431, "nombre": "Matheu Ronald Vidal Morales", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] },
        { "id": 432, "nombre": "Lucas Pacheco Mamani", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] }
        ],
    "5A": [
        { "id": 501, "nombre": "Leonela Marcela Rasguido", "entregas": [8, 8, 0, 0], "notas entrega": [8, 7, 0, 0], "notas ser": [3, 3] },
        { "id": 502, "nombre": "Abigail Alexandra Abasto Garcia", "entregas": [9, 8, 9, 0], "notas entrega": [8, 8, 8, 0], "notas ser": [4, 4] },
        { "id": 503, "nombre": "Anibal Gael Aguilar Mendez", "entregas": [8, 0, 0, 0], "notas entrega": [9, 0, 0, 0], "notas ser": [3, 4] },
        { "id": 504, "nombre": "Ian Antezana Ayma", "entregas": [9, 9, 9, 0], "notas entrega": [9, 9, 9, 0], "notas ser": [4, 5] },
        { "id": 505, "nombre": "Nicol Alejandra Carvallo Mamani", "entregas": [7, 7, 7, 0], "notas entrega": [7, 7, 7, 0], "notas ser": [3, 4] },
        { "id": 506, "nombre": "Katrina Barbara Cazorla Cano", "entregas": [9, 0, 0, 0], "notas entrega": [9, 0, 0, 0], "notas ser": [4, 4] },
        { "id": 507, "nombre": "Genesis Romaneth Claros Gutierrez", "entregas": [0, 8, 0, 0], "notas entrega": [0, 8, 0, 0], "notas ser": [4, 4] },
        { "id": 508, "nombre": "Abad Eduin Copa Altamirano", "entregas": [8, 9, 0, 0], "notas entrega": [8, 8, 0, 0], "notas ser": [4, 5] },
        { "id": 509, "nombre": "Micaela Cusi Antonio", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [4, 4] },
        { "id": 510, "nombre": "Ana Jhessica Fernandez Almendras", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [3, 3] },
        { "id": 511, "nombre": "Anderson Felix Gallego Muruchi", "entregas": [0, 8, 0, 0], "notas entrega": [0, 9, 0, 0], "notas ser": [4, 4] },
        { "id": 512, "nombre": "Valentina Esperanza Garcia Rosa", "entregas": [9, 9, 8, 0], "notas entrega": [9, 8, 8, 0], "notas ser": [4, 4] },
        { "id": 513, "nombre": "Dereck Abdiel Laime Guardia", "entregas": [8, 9, 0, 0], "notas entrega": [8, 8, 0, 0], "notas ser": [3, 4] },
        { "id": 514, "nombre": "Lucero Audrey Marin Ibañez", "entregas": [0, 8, 0, 0], "notas entrega": [0, 9, 0, 0], "notas ser": [4, 4] },
        { "id": 515, "nombre": "Carolina Mejia Flores", "entregas": [0, 8, 0, 0], "notas entrega": [0, 9, 0, 0], "notas ser": [4, 5] },
        { "id": 516, "nombre": "Dais Maricielo Miranda Yugar", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [4, 4] },
        { "id": 517, "nombre": "Pablo Alexis Molina Figueroa", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [4, 4] },
        { "id": 518, "nombre": "Zoe Valentina Parra Dalence", "entregas": [8, 0, 0, 0], "notas entrega": [9, 0, 0, 0], "notas ser": [4, 4] },
        { "id": 519, "nombre": "Hector Bastian Pozo Salas", "entregas": [8, 9, 9, 0], "notas entrega": [9, 8, 8, 0], "notas ser": [3, 4] },
        { "id": 520, "nombre": "Nicolas Alejandro Rocabado Flores", "entregas": [8, 8, 0, 0], "notas entrega": [7, 8, 0, 0], "notas ser": [4, 4] },
        { "id": 521, "nombre": "Valentina Zoe Velasquez Cano", "entregas": [8, 8, 0, 0], "notas entrega": [7, 7, 0, 0], "notas ser": [4, 4] },
        { "id": 522, "nombre": "Jose Miguel Zarate Marcani", "entregas": [0, 0, 9, 0], "notas entrega": [0, 0, 8, 0], "notas ser": [4, 4] },
        { "id": 523, "nombre": "Sofia Arevalo Escalante", "entregas": [8, 8, 0, 0], "notas entrega": [7, 7, 0, 0], "notas ser": [4, 4] }
        ],
    "5B": [
        { "id": 524, "nombre": "Diana Alejandra Barriga Rodriguez", "entregas": [0, 9, 0, 0], "notas entrega": [0, 9, 0, 0], "notas ser": [3, 3] },
        { "id": 525, "nombre": "Anahi Cayola Ojeda", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [3, 4] },
        { "id": 526, "nombre": "Mayerli Chavez Dias", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [3, 4] },
        { "id": 527, "nombre": "Erick Alexander Choque Lopez", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [3, 4] },
        { "id": 528, "nombre": "Ian Gabriel Cruz Cadena", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [3, 4] },
        { "id": 529, "nombre": "Jocabed Escobar Leon", "entregas": [9, 9, 0, 0], "notas entrega": [9, 9, 0, 0], "notas ser": [4, 4] },
        { "id": 530, "nombre": "Diego Gonzales Romero", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [3, 4] },
        { "id": 531, "nombre": "Eythan Adrian Gutierrez Cavero", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [3, 4] },
        { "id": 532, "nombre": "Lukaz Vincez Mamani Challapa", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [3, 4] },
        { "id": 533, "nombre": "Cristina Anthonella Mancilla Jove", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [3, 3] },
        { "id": 534, "nombre": "Tayri Aynoa Marca Choque", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [4, 4] },
        { "id": 535, "nombre": "Sebastian Andre Navia Osinaga", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [3, 4] },
        { "id": 536, "nombre": "Edward Benjamin Panozo Vargas", "entregas": [9, 9, 0, 0], "notas entrega": [9, 9, 0, 0], "notas ser": [4, 5] },
        { "id": 537, "nombre": "Miguel Paredes Choque", "entregas": [0, 9, 0, 0], "notas entrega": [0, 8, 0, 0], "notas ser": [3, 4] },
        { "id": 538, "nombre": "Matt Adrian Paredes Rojas", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [3, 3] },
        { "id": 539, "nombre": "Nathaly Ruth Polo Tamayo", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [3, 4] },
        { "id": 540, "nombre": "Adrian Rodriguez Agreda", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [3, 4] },
        { "id": 541, "nombre": "Rosario Tapia Reynaga", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [4, 4] }
        ],
    "6A": [
        { "id": 601, "nombre": "Abdias Lopez", "entregas": [0, 8, 0, 0], "notas entrega": [0, 8, 0, 0], "notas ser": [3, 3] },
        { "id": 602, "nombre": "Arianne Aguayo Huchahuanca", "entregas": [8, 0, 0, 0], "notas entrega": [8, 0, 0, 0], "notas ser": [4, 4] },
        { "id": 603, "nombre": "Alejandro Almancy Guillen", "entregas": [0, 8, 0, 0], "notas entrega": [0, 8, 0, 0], "notas ser": [4, 4] },
        { "id": 604, "nombre": "Isaac Deiner Alvis Flores", "entregas": [8, 8, 0, 0], "notas entrega": [7, 8, 0, 0], "notas ser": [3, 4] },
        { "id": 605, "nombre": "Maxwell Camilo Aquino Claure", "entregas": [8, 8, 0, 0], "notas entrega": [8, 7, 0, 0], "notas ser": [3, 4] },
        { "id": 606, "nombre": "Adriano Ezequiel Arce Chumacero", "entregas": [9, 9, 0, 0], "notas entrega": [8, 8, 0, 0], "notas ser": [4, 4] },
        { "id": 607, "nombre": "Nisma Aylin Fernandez Oruña", "entregas": [9, 0, 0, 0], "notas entrega": [8, 0, 0, 0], "notas ser": [3, 4] },
        { "id": 608, "nombre": "Hender Milan Flores Cayo", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [3, 4] },
        { "id": 609, "nombre": "Arleth Yajayra Mollo Medina", "entregas": [8, 0, 0, 0], "notas entrega": [7, 0, 0, 0], "notas ser": [4, 4] },
        { "id": 610, "nombre": "Nicolas Anthony Navia Osinaga", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [3, 4] },
        { "id": 611, "nombre": "Eithan Mariano Ochoa Calle", "entregas": [9, 8, 0, 0], "notas entrega": [8, 9, 0, 0], "notas ser": [4, 5] },
        { "id": 612, "nombre": "Jhohan Jared Ramos Tuco", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [4, 4] },
        { "id": 613, "nombre": "Damaris Helen Rojas Gallego", "entregas": [9, 9, 0, 0], "notas entrega": [8, 8, 0, 0], "notas ser": [4, 5] },
        { "id": 614, "nombre": "Santiago Rojas Rodriguez", "entregas": [9, 10, 0, 0], "notas entrega": [9, 10, 0, 0], "notas ser": [4, 5] },
        { "id": 615, "nombre": "Antonio Sebastian Roman Garcia", "entregas": [9, 0, 0, 0], "notas entrega": [9, 0, 0, 0], "notas ser": [4, 5] },
        { "id": 616, "nombre": "Lucas Raul Ulunque Rivera", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] }
        ],
    "6B": [
        { "id": 617, "nombre": "Fiorella Lohayne Garnica", "entregas": [9, 9, 0, 0], "notas entrega": [8, 9, 0, 0], "notas ser": [4, 4] },
        { "id": 618, "nombre": "Juanito Santiago Haziel Zelada", "entregas": [0, 9, 0, 0], "notas entrega": [0, 9, 0, 0], "notas ser": [3, 4] },
        { "id": 619, "nombre": "Emanuel Alexander Abasto Garcia", "entregas": [9, 0, 0, 0], "notas entrega": [8, 0, 0, 0], "notas ser": [4, 4] },
        { "id": 620, "nombre": "Adrian Armando Anty Humeres", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [3, 3] },
        { "id": 621, "nombre": "Samael Daniel Arnez Duran", "entregas": [0, 8, 0, 0], "notas entrega": [0, 7, 0, 0], "notas ser": [3, 4] },
        { "id": 622, "nombre": "Jazmin Cano Peredo", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [3, 4] },
        { "id": 623, "nombre": "Maikel Marcelo Cespedes Gutierrez", "entregas": [8, 0, 0, 0], "notas entrega": [7, 0, 0, 0], "notas ser": [3, 4] },
        { "id": 624, "nombre": "Violeth Arianne Condo Quenta", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [4, 4] },
        { "id": 625, "nombre": "Ricardo Cuellar Delgadillo", "entregas": [8, 0, 0, 0], "notas entrega": [7, 0, 0, 0], "notas ser": [3, 4] },
        { "id": 626, "nombre": "Thiago Herrera Velarde", "entregas": [0, 9, 0, 0], "notas entrega": [0, 8, 0, 0], "notas ser": [3, 4] },
        { "id": 627, "nombre": "Missael Higuera Laureano", "entregas": [8, 0, 0, 0], "notas entrega": [7, 0, 0, 0], "notas ser": [3, 4] },
        { "id": 628, "nombre": "Luz Esmeralda Patiño Ramos", "entregas": [9, 0, 0, 0], "notas entrega": [9, 0, 0, 0], "notas ser": [4, 5] },
        { "id": 629, "nombre": "Ilaira Angeli Peña Arias", "entregas": [8, 0, 0, 0], "notas entrega": [8, 0, 0, 0], "notas ser": [4, 4] },
        { "id": 630, "nombre": "Fernanda Marcela Quispe Chambi", "entregas": [8, 0, 0, 0], "notas entrega": [9, 0, 0, 0], "notas ser": [4, 4] },
        { "id": 631, "nombre": "Gabriela Andrea Tapia Condori", "entregas": [9, 9, 0, 0], "notas entrega": [9, 9, 0, 0], "notas ser": [4, 5] },
        { "id": 632, "nombre": "Angie Antonete Urquidi Aguilar", "entregas": [8, 8, 0, 0], "notas entrega": [7, 7, 0, 0], "notas ser": [4, 5] },
        { "id": 633, "nombre": "Yhoy Dariel Vargas Llave", "entregas": [0, 0, 0, 0], "notas entrega": [0, 0, 0, 0], "notas ser": [0, 0] }
        ]
});

// Estado Global de la Aplicación
let cursoSeleccionadoActual = null;
let estudianteSeleccionadoActual = null;
let detalleTimeout = null;

// Inicialización
window.addEventListener('DOMContentLoaded', () => {
    iniciarTypewriterPortada();
    renderizarCursos();
});

// Portada Typewriter
const texts = ["Daniel Salamanca", "Nivel primaria", "Turno mañana", "Aprendo computación"];
let txtIndex = 0, charIndex = 0, isDeleting = false;
const typewriterEl = document.getElementById('typewriter');

function iniciarTypewriterPortada() {
    if (!typewriterEl) return;
    const currentText = texts[txtIndex];
    if (isDeleting) {
        typewriterEl.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typewriterEl.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    let speed = isDeleting ? 40 : 70;
    if (!isDeleting && charIndex === currentText.length) {
        speed = 1800; isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false; txtIndex = (txtIndex + 1) % texts.length; speed = 500;
    }
    setTimeout(iniciarTypewriterPortada, speed);
}

function renderizarCursos() {
    const container = document.getElementById('gridCursos');
    if (!container) return;
    
    const fragment = document.createDocumentFragment();
    CURSOS_CONFIG.forEach(curso => {
        const card = document.createElement('div');
        card.className = 'card';
        card.style.background = `linear-gradient(135deg, ${curso.colorClaro}, ${curso.colorOscuro})`;
        card.onclick = () => abrirModalCurso(curso.id);
        card.innerHTML = `<h3>${curso.nombre}</h3><p>${curso.desc}</p>`;
        fragment.appendChild(card);
    });
    container.replaceChildren(fragment);
}

function abrirModalCurso(cursoBaseId) {
    cursoSeleccionadoActual = cursoBaseId;
    const cursoObj = CURSOS_CONFIG.find(c => c.id === cursoBaseId);
    const tituloEl = document.getElementById('titulo-curso');
    if (tituloEl) tituloEl.textContent = cursoObj ? cursoObj.nombre : "Curso";

    if (cursoObj) {
        const degradado = `linear-gradient(135deg, ${cursoObj.colorClaro}, ${cursoObj.colorOscuro})`;
        const btnA = document.getElementById('btnParaleloA');
        const btnB = document.getElementById('btnParaleloB');
        const cajaModal = document.getElementById('cajaModalContent');
        
        if (btnA) btnA.style.background = degradado;
        if (btnB) btnB.style.background = degradado;
        if (cajaModal) cajaModal.style.border = `3px solid ${cursoObj.colorClaro}`;
    }
    document.getElementById('modalParalelo')?.classList.add('active');
}

function cerrarParalelo() {
    document.getElementById('modalParalelo')?.classList.remove('active');
}

function elegirParalelo(paraleloLetra) {
    cerrarParalelo();
    cursoSeleccionadoActual = cursoSeleccionadoActual + paraleloLetra; 
    cargarVistaEstudiantes();
}

function cargarVistaEstudiantes() {
    const cursoBaseId = cursoSeleccionadoActual.charAt(0);
    const paraleloLetra = cursoSeleccionadoActual.charAt(1);
    const cursoBase = CURSOS_CONFIG.find(c => c.id === cursoBaseId);
    
    const tituloCursoEl = document.getElementById('tituloCursoParalelo');
    if (tituloCursoEl) {
        tituloCursoEl.textContent = `${cursoBase ? cursoBase.nombre : "Curso"} - Paralelo ${paraleloLetra}`;
    }

    const grid = document.getElementById('gridEstudiantes');
    if (!grid) return;
    
    const fragment = document.createDocumentFragment();
    const lista = ESTUDIANTES_POR_CURSO[cursoSeleccionadoActual] || [
        { id: 999, nombre: "ESTUDIANTE DE PRUEBA", entregas: [8, 8, 8, 8], "notas entrega": [8, 8, 8, 8], "notas ser": [5, 5] }
    ];

    lista.forEach(estRaw => {
        const est = validateStudent(estRaw);
        const realizadas = est.entregas.filter(n => n > 0).length;
        let emKey = "TRISTE";
        if (realizadas === 4) emKey = "FELIZ";
        else if (realizadas > 0) emKey = "NEUTRO";
        const em = EMOJIS[emKey];

        let checksHtml = "";
        est.entregas.forEach(entregado => {
            checksHtml += entregado > 0 ? `<div class="icono-check bien" aria-label="Entregado">✓</div>` : `<div class="icono-check mal" aria-label="No entregado">✕</div>`;
        });

        const avatar = document.createElement('div');
        avatar.className = 'avatar';
        avatar.onclick = () => verDetalleEstudiante(estRaw);
        avatar.innerHTML = `
            <picture>
                <source srcset="${em.webp}" type="image/webp">
                <img class="emoji" src="${em.gif}" alt="${em.alt}" width="70" height="70" loading="lazy">
            </picture>
            <div class="nombre">${est.nombre}</div>
            <div class="entregas">${checksHtml}</div>
        `;
        fragment.appendChild(avatar);
    });

    grid.replaceChildren(fragment);
    irAVista('vistaEstudiantes');
}

// Resiliencia y Sanitización de Datos
function validateStudent(data = {}) {
    const normalize = (arr, len) => {
        const res = Array.isArray(arr) ? arr.map(n => Math.max(0, Math.min(10, Math.round(Number(n) || 0)))) : [];
        while (res.length < len) res.push(0);
        if (res.length > len) res.length = len;
        return res;
    };
    
    return {
        id: typeof data.id === "number" ? data.id : 0,
        nombre: typeof data.nombre === "string" ? data.nombre.trim() : "ESTUDIANTE",
        entregas: normalize(data.entregas, 4),
        notasEntrega: normalize(data["notas entrega"] || data.notasEntrega, 4),
        notasSer: normalize(data["notas ser"] || data.notasSer, 2)
    };
}

function verDetalleEstudiante(rawEst) {
    const est = validateStudent(rawEst);
    estudianteSeleccionadoActual = est;

    // Extraer el grado actual (ej: "1" de "1A" o "3" de "3B")
    const gradoKey = cursoSeleccionadoActual ? cursoSeleccionadoActual.charAt(0) : "1";
    const contenidoGrado = CONTENIDO_POR_GRADO[gradoKey] || CONTENIDO_POR_GRADO["1"];

    irAVista('vistaDetalle');
    renderEmojiDetalle(est);
    renderEstrellasDetalle(est);
    renderTareasDetalleDinamico(est, contenidoGrado.misionesInfo);
    renderRecursosYPendientesDinamico(contenidoGrado);
    iniciarTypewriterEstudiante(est.nombre);
}

function renderEmojiDetalle(est) {
    const picture = document.getElementById("emojiPicture");
    if (!picture) return;

    const realizadas = est.entregas.filter(n => n > 0).length;
    let emoji = EMOJIS.TRISTE;
    if (realizadas === 4) emoji = EMOJIS.FELIZ;
    else if (realizadas > 0) emoji = EMOJIS.NEUTRO;

    picture.innerHTML = `
        <source srcset="${emoji.webp}" type="image/webp">
        <img class="emoji" src="${emoji.gif}" alt="${emoji.alt}" width="56" height="56">
    `;
}

function renderEstrellasDetalle(est) {
    const container = document.getElementById("estrellas");
    if (!container) return;

    const total = 10;
    const pintadas = Math.min(total, (est.notasSer[0] || 0) + (est.notasSer[1] || 0));
    const fragment = document.createDocumentFragment();

    for (let i = 1; i <= total; i++) {
        const span = document.createElement("span");
        span.className = i <= pintadas ? "llena" : "vacia";
        span.textContent = i <= pintadas ? "★" : "☆";
        fragment.appendChild(span);
    }
    container.replaceChildren(fragment);
}

function renderTareasDetalleDinamico(est, misionesInfo) {
    const grid = document.getElementById("gridTareas");
    if (!grid) return;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < 4; i++) {
        const notaColor = est.entregas[i];
        const notaTrofeo = est.notasEntrega[i];
        const info = misionesInfo[i] || { emoji: "⭐", titulo: "Misión", desc: "Actividad asignada" };

        let colorClass = "color-rojo";
        if (notaColor >= 1 && notaColor <= 7) colorClass = "color-amarillo";
        else if (notaColor >= 8) colorClass = "color-verde";

        let trofeosCount = 0;
        if (notaTrofeo >= 1 && notaTrofeo <= 7) trofeosCount = 2;
        else if (notaTrofeo >= 8) trofeosCount = 3;

        const icon = notaColor > 0 ? "✓" : "–";
        const caja = document.createElement("div");
        caja.className = `caja-tarea ${colorClass}`;

        caja.innerHTML = `
            <div>
                <span class="emoji-tarea" aria-hidden="true">${info.emoji}</span>
                <div class="titulo-tarea">${info.titulo}</div>
                <p class="desc-tarea">${info.desc}</p>
            </div>
            <div class="trofeos" aria-label="${trofeosCount} trofeos">${"🏆".repeat(trofeosCount)}</div>
            <div class="icono">${icon}</div>
        `;
        fragment.appendChild(caja);
    }
    grid.replaceChildren(fragment);
}

function renderRecursosYPendientesDinamico(contenidoGrado) {
    const textoRecursosEl = document.getElementById("textoRecursos");
    if (textoRecursosEl) textoRecursosEl.textContent = contenidoGrado.recursosTexto;

    const listaRecursosEl = document.getElementById("listaRecursos");
    if (listaRecursosEl) {
        const fragment = document.createDocumentFragment();
        contenidoGrado.recursosLista.forEach(item => {
            const li = document.createElement("li");
            li.innerHTML = item;
            fragment.appendChild(li);
        });
        listaRecursosEl.replaceChildren(fragment);
    }

    const listaPendientesEl = document.getElementById("listaPendientes");
    if (listaPendientesEl) {
        const fragment = document.createDocumentFragment();
        contenidoGrado.pendientes.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            fragment.appendChild(li);
        });
        listaPendientesEl.replaceChildren(fragment);
    }
}

function iniciarTypewriterEstudiante(nombreEstudiante) {
    const targetEl = document.getElementById('nombreTypewriter');
    if (!targetEl) return;
    
    if (detalleTimeout) {
        clearTimeout(detalleTimeout);
        detalleTimeout = null;
    }

    let cIdx = 0;
    let deleting = false;

    function escribirEstudiante() {
        if (!document.getElementById('vistaDetalle')?.classList.contains('active')) return;

        if (deleting) {
            targetEl.textContent = nombreEstudiante.substring(0, cIdx - 1);
            cIdx--;
        } else {
            targetEl.textContent = nombreEstudiante.substring(0, cIdx + 1);
            cIdx++;
        }

        let speed = deleting ? 40 : 70;
        if (!deleting && cIdx === nombreEstudiante.length) {
            speed = 1800; 
            deleting = true;
        } else if (deleting && cIdx === 0) {
            deleting = false;
            speed = 500; 
        }

        detalleTimeout = setTimeout(escribirEstudiante, speed);
    }
    escribirEstudiante();
}

function regresarAlListado() {
    if (detalleTimeout) {
        clearTimeout(detalleTimeout);
        detalleTimeout = null;
    }
    irAVista('vistaEstudiantes');
}

function irAVista(id) {
    document.querySelectorAll('.vista-seccion').forEach(v => v.classList.remove('active'));
    document.getElementById(id)?.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
