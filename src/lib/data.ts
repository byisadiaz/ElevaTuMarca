export const nicheData = {
    "Moda": [
        "Ropa Femenina", "Ropa Masculina", "Ropa Infantil", "Ropa sin género (Genderless)",
        "Moda Sostenible / Ética", "Moda de Lujo", "Moda Rápida (Fast Fashion)", "Moda Plus Size",
        "Moda Petite", "Trajes de Baño", "Ropa Deportiva (Activewear)", "Ropa Interior / Lencería",
        "Vestidos de Novia / Fiesta", "Uniformes / Ropa Corporativa"
    ],
    "Accesorios": [
        "Joyería Fina", "Bisutería / Joyería de Moda", "Bolsos y Carteras", "Calzado",
        "Gafas / Lentes de sol", "Sombreros y Tocados", "Relojes", "Pañuelos y Bufandas",
        "Cinturones y Correas", "Accesorios para el Cabello"
    ],
    "Belleza y Cuidado Personal": [
        "Maquillaje (Cosméticos)", "Cuidado de la Piel (Skincare)", "Cuidado del Cabello (Haircare)",
        "Perfumería", "Cuidado de Uñas (Manicura/Pedicura)", "Belleza Vegana / Orgánica",
        "Productos de Afeitado y Cuidado Masculino", "Herramientas de Belleza (Brochas, etc.)"
    ],
    "Servicios de Imagen y Estilo": [
        "Asesoría de Imagen Personal", "Personal Shopper", "Estilismo de Moda (Styling)",
        "Consultoría de Colorimetría", "Análisis de Guardarropa", "Asesoría de Imagen Corporativa",
        "Producción de Moda (Editoriales)"
    ],
    "Servicios de Belleza": [
        "Salón de Belleza / Peluquería", "Estudio de Maquillaje", "Centro de Estética / Spa",
        "Barbería", "Estudio de Uñas (Nail Bar)", "Diseño de Cejas y Pestañas",
        "Microblading / Micropigmentación"
    ],
    "Bienestar y Estilo de Vida": [
        "Centro de Yoga / Pilates", "Gimnasio / Centro Fitness", "Nutrición y Dietética",
        "Coaching de Bienestar", "Productos de Aromaterapia", "Suplementos y Vitaminas"
    ],
    "Otro": [
        "Fotografía de Moda/Belleza", "Agencia de Modelos", "Marketplace / Tienda Multimarca",
        "Educación / Cursos de Moda o Belleza", "Otro"
    ]
};

export const universalStyles = {
    'Persuasivo': { 
        keywords: ['Magnética', 'Atractiva', 'Provocadora', 'Sensual', 'Apasionada', 'Irresistible'], 
        meaning: 'El cerebro de tu cliente se conecta con el <strong class="text-primary">deseo y el poder personal</strong>. Te perciben como una marca que despierta la pasión y la autoconfianza.',
        color: '#EF4444', // Red
        fashionStyle: 'Seductor'
    },
    'Resolutivo': { 
        keywords: ['Original', 'Innovadora', 'Expresiva', 'Artística', 'Visionaria', 'Diferente'], 
        meaning: 'El cerebro de tu cliente se conecta con la <strong class="text-primary">libertad y la autoexpresión</strong>. Te perciben como una marca que rompe moldes y les da permiso para ser únicos.',
        color: '#F97316', // Orange
        fashionStyle: 'Creativo'
    },
    'Cercano': { 
        keywords: ['Sencilla', 'Cercana', 'Cómoda', 'Libre', 'Descomplicada', 'Natural'], 
        meaning: 'El cerebro de tu cliente se conecta con la <strong class="text-primary">autenticidad y la confianza</strong>. Te perciben como una marca honesta y accesible, generando una sensación de amistad y comodidad.',
        color: '#6B7280', // Gray
        fashionStyle: 'Casual'
    },
    'Conservador': { 
        keywords: ['Profesional', 'Disciplinada', 'Confiable', 'Rigurosa', 'Formal', 'Clásica'], 
        meaning: 'El cerebro de tu cliente se conecta con la <strong class="text-primary">seguridad y el orden</strong>. Te perciben como una marca fiable y experta, una apuesta segura que nunca falla.',
        color: '#EAB308', // Yellow
        fashionStyle: 'Tradicional'
    },
    'Idealista': { 
        keywords: ['Delicada', 'Empática', 'Amorosa', 'Sentimental', 'Conectada', 'Dulce'], 
        meaning: 'El cerebro de tu cliente se conecta con la <strong class="text-primary">conexión y el cuidado</strong>. Te perciben como una marca que entiende sus emociones y les ofrece un refugio de ternura y afecto.',
        color: '#22C55E', // Green
        fashionStyle: 'Romántico'
    },
    'Introspectivo': { 
        keywords: ['Tranquila', 'Espiritual', 'Equilibrada', 'Reflexiva', 'Natural', 'Serena'], 
        meaning: 'El cerebro de tu cliente se conecta con la <strong class="text-primary">paz y la claridad mental</strong>. Te perciben como una marca que ofrece un escape del caos, un momento de calma y bienestar.',
        color: '#D2B48C', // Beige/Tan
        fashionStyle: 'Zen'
    },
    'Histriónico': { 
        keywords: ['Impactante', 'Vanguardista', 'Excéntrica', 'Intensa', 'Arriesgada', 'Teatral'], 
        meaning: 'El cerebro de tu cliente se conecta con la <strong class="text-primary">audacia y la notoriedad</strong>. Te perciben como una marca que no pide permiso, que se impone y deja una huella imborrable.',
        color: '#14B8A6', // Turquoise/Teal
        fashionStyle: 'Dramático'
    },
    'Visionario': { 
        keywords: ['Distinguida', 'Imponente', 'Meticulosa', 'Exclusiva', 'Refinada', 'Líder'], 
        meaning: 'El cerebro de tu cliente se conecta con la <strong class="text-primary">seguridad y la distinción</strong>. Te perciben como una marca que evoca estatus, control y aspiración.',
        color: '#4F46E5', // Indigo
        fashionStyle: 'Elegante'
    }
};

export const testSteps = [
    { title: "Paso 1: La Esencia de tu Marca", subtitle: "Selecciona 5 palabras que definan los valores fundamentales y el corazón de tu negocio.", selections: 5 },
    { title: "Paso 2: La Personalidad de tu Marca", subtitle: "¿Cómo actúa y se comunica tu marca? Elige 5 adjetivos que describan su carácter.", selections: 5 },
    { title: "Paso 3: La Promesa de tu Marca", subtitle: "¿Qué le ofreces al mundo? Escoge 5 palabras que representen el resultado y la experiencia que entregas.", selections: 5 }
];
