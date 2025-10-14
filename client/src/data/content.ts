export interface Section {
  id: string;
  title: string;
  content: string;
}

export interface Block {
  id: string;
  title: string;
  sections: Section[];
}

export interface Session {
  id: string;
  title: string;
  status: "active" | "coming-soon";
  blocks: Block[];
}

// Fixed sections structure - same for all blocks (4 sections, no PLAN B)
const createSections = (blockName: string): Section[] => [
  {
    id: "problema",
    title: "EL PROBLEMA",
    content: `[Placeholder: Problem description for ${blockName} will appear here]`
  },
  {
    id: "solucion",
    title: "LA SOLUCIÓN",
    content: `[Placeholder: Solution explanation for ${blockName} will appear here]`
  },
  {
    id: "implementar",
    title: "CÓMO IMPLEMENTARLO",
    content: `[Placeholder: Implementation steps for ${blockName} will appear here]`
  },
  {
    id: "ahora-tu",
    title: "AHORA TÚ",
    content: `[Placeholder: Hands-on exercise for ${blockName} will appear here]`
  }
];

// Block 1 content from PDF
const block1Sections: Section[] = [
  {
    id: "problema",
    title: "EL PROBLEMA",
    content: `Déjame preguntarte algo: ¿cuántas veces esta semana has necesitado escribir un email largo y complejo, y has sentido que te llevaba una eternidad? ¿Cuántas veces has tenido una idea brillante en la cabeza, pero al intentar plasmarla escribiendo, se ha diluido en el camino?

### La brecha entre pensar y escribir

Aquí está el problema real: **tu cerebro procesa información y genera ideas a una velocidad de 200 kilómetros por hora, pero tus dedos sobre el teclado apenas alcanzan los 40**. Esta brecha no es solo una cuestión de velocidad, es una cuestión de **eficiencia** y de cómo aprovechas tu **tiempo más valioso**.

Piensa en tu última semana laboral. Seguramente te has enfrentado a alguna de estas situaciones:

Necesitabas redactar un correo explicando un problema técnico o un cambio estratégico importante. Te sentaste frente al ordenador y **veinte minutos después**, seguías dándole vueltas a la redacción, intentando que sonara profesional pero natural. Al final, el email quedó correcto, pero te **consumió un tiempo precioso** que podrías haber invertido en resolver el problema en sí.

O quizás estabas intentando explicarle algo complejo a una inteligencia artificial para que te ayudara con un proyecto. Escribir todos los detalles, el contexto, los matices de lo que necesitabas, se convirtió en una **tarea tediosa**. Al final, te conformaste con una explicación más simple de lo que realmente querías transmitir, y la respuesta que obtuviste fue, en consecuencia, menos útil de lo que esperabas.

### El costo real de escribir

La realidad es clara: **escribir es más lento que pensar. Mucho más lento.** Y cuando tu profesión exige tomar decisiones rápidas, comunicarte con claridad y gestionar múltiples proyectos simultáneamente, **cada minuto cuenta**. No se trata de ser impaciente, se trata de ser estratégico con tu recurso más limitado: tu tiempo.

Además, hay algo más sutil pero igual de importante. Cuando hablas, te expresas de forma **natural, fluida, con matices** y con la riqueza de tu experiencia. Cuando escribes, especialmente si no eres escritor profesional, tiendes a sonar más rígido, más formal, a veces incluso menos claro. **Pierdes esa naturalidad** que hace que tu comunicación sea efectiva.

Entonces, ¿qué pasaría si pudieras **pensar en voz alta** y que todo quedara capturado, instantáneamente, en texto? ¿Qué pasaría si pudieras explicar ideas complejas hablando, como lo harías en una reunión con tu equipo, y que esas palabras se convirtieran automáticamente en un documento estructurado?

**Esto es exactamente lo que vas a desbloquear ahora.**`
  },
  {
    id: "solucion",
    title: "LA SOLUCIÓN",
    content: `**El Escriba** es tu capacidad de convertir voz en texto de forma inmediata, como si tuvieras un asistente personal transcribiendo cada palabra que pronuncias. No es magia, es **tecnología que ya tienes disponible** en tu ordenador, pero que probablemente no estás aprovechando al máximo, o quizás ni siquiera sabías que existía de esta forma tan accesible.

Déjame mostrarte **tres casos de uso concretos** donde El Escriba va a transformar tu forma de trabajar.

### Caso 1: Emails y documentos en un tercio del tiempo

Imagina que tienes que redactar un informe ejecutivo o un email explicando los resultados del último trimestre. Normalmente te llevaría **quince o veinte minutos** escribirlo, revisarlo, ajustar el tono, asegurarte de que está todo claro. Con El Escriba, activas el dictado, hablas durante **cinco minutos** explicando los puntos clave como se los explicarías a un colega en una conversación, y obtienes un texto base completo.

Aquí está el detalle importante: cuando hablas, **suenas como una persona, no como un robot corporativo**. Tu texto captura tu tono natural, tu forma de explicar las cosas. Luego, tomas esa transcripción y se la pasas a tu herramienta de inteligencia artificial favorita con una instrucción simple: **estructura este texto, mejora la redacción y dale formato profesional**.

En **cinco minutos de dictado más dos minutos de edición con IA**, tienes un documento que antes te llevaba veinte minutos. **Has recuperado más de diez minutos** y, sinceramente, el resultado suele ser mejor porque partiste de tu voz natural.

### Caso 2: Explica problemas complejos a la inteligencia artificial

Aquí es donde El Escriba se vuelve realmente poderoso. Cuando necesitas que una inteligencia artificial te ayude con algo complejo, un análisis de datos, una estrategia de proyecto, una solución técnica, **la calidad de la respuesta depende directamente de la calidad de tu pregunta**. Escribir una pregunta detallada con todo el contexto necesario puede ser agotador y, seamos honestos, muchas veces te quedas corto en los detalles porque te da pereza escribir tanto.

Con El Escriba, **simplemente hablas**. Explicas el problema como se lo explicarías a un experto en tu equipo, durante dos o tres minutos, con todos los matices, el contexto, los intentos previos, las restricciones del proyecto. La IA recibe una **explicación completa, rica en detalles**, y puede darte una respuesta mucho más ajustada a lo que realmente necesitas. **Tu cerebro fluye mejor hablando que escribiendo**, y la IA entiende perfectamente el contexto conversacional.

### Caso 3: Brainstorming sin fricción

Tienes una idea en la cabeza, o necesitas desarrollar un concepto rápidamente. En lugar de ponerte a escribir puntos sueltos en un documento, activas El Escriba y empiezas a hablar. Ideas, conexiones, ejemplos, preguntas que surgen sobre la marcha, **todo queda capturado instantáneamente**. El flujo de pensamiento no se interrumpe, **no hay fricción** entre la idea y su captura.

Vas a aportar muchos más detalles, muchos más matices hablando que escribiendo. Y esos detalles son los que luego convierten una idea básica en una propuesta sólida. Después puedes tomar esa transcripción y trabajarla, estructurarla, refinarla, pero **la fase creativa inicial, la más importante, fue rápida y sin barreras**.

### El denominador común

Estos tres casos tienen algo en común: **recuperas tiempo, mejoras la calidad de tu comunicación y reduces la fricción** entre tu pensamiento y su materialización. No estás cambiando radicalmente tu forma de trabajar, estás eliminando un cuello de botella que ni siquiera sabías que tenías.`
  },
  {
    id: "implementar",
    title: "CÓMO IMPLEMENTARLO",
    content: `Ahora vamos a activar El Escriba en tu sistema. El proceso es sencillo, pero es importante que lo hagas bien desde el principio para que funcione de forma fiable. Dependiendo de si usas **Mac o Windows**, los pasos son ligeramente diferentes, así que sigue las instrucciones correspondientes a tu sistema.

### Configuración en Mac

Si trabajas con Mac, el **dictado por voz ya está integrado** en el sistema operativo, solo necesitas activarlo y configurar el atajo de teclado que más te convenga.

Primero, abre los **Ajustes del Sistema**. Puedes hacerlo desde el menú Apple en la esquina superior izquierda o usando Spotlight. Una vez dentro, ve a la sección de **Teclado**. Ahí encontrarás una opción llamada **Dictado**. Actívala.

Cuando actives el dictado, el sistema te pedirá que elijas el **idioma principal** para la transcripción. Selecciona español, o el idioma en el que vayas a dictar la mayor parte del tiempo. Puedes cambiar esto después si necesitas trabajar en varios idiomas.

Lo siguiente es configurar el **atajo de teclado**. Apple ofrece varias opciones, pero la más práctica es **presionar dos veces la tecla Función**. Esta tecla está en la esquina inferior izquierda de tu teclado, marcada como "fn". Con este atajo, en cualquier momento que tengas el cursor en un campo de texto, email, documento o chat, solo necesitas **pulsar dos veces la tecla Función** para que empiece a escucharte.

Cuando actives el dictado de esta forma, verás aparecer un pequeño **icono de micrófono con un círculo azul pulsante**. Ese círculo azul indica que el sistema está escuchando activamente. A diferencia de otros sistemas, en Mac verás cómo el texto aparece **directamente en el lugar donde tienes el cursor, en tiempo real**, palabra por palabra. Es inmediato y visual.

Para detener el dictado, simplemente presiona la **tecla Escape** o vuelve a pulsar **dos veces la tecla Función**. El sistema dejará de escuchar y el texto quedará fijado en tu documento.

[VIDEO:-96CFd2SmR8:Tutorial de configuración del dictado en Mac]

### Configuración en Windows 11

Si trabajas con Windows, el proceso tiene un par de pasos adicionales porque necesitas activar tanto el **reconocimiento de voz** como dar los **permisos necesarios** al sistema para acceder a tu micrófono.

Empieza abriendo la **Configuración de Windows**. Puedes hacerlo presionando las teclas **Windows + I**, o buscando "Configuración" en el menú de inicio. Una vez dentro, dirígete a la sección **Privacidad y Seguridad**. Aquí es donde vas a dar los permisos necesarios.

Busca la opción de **Voz** y activa el **"Reconocimiento de voz en línea"**. Este es el motor que procesa lo que dices y lo convierte en texto. Sin esto activado, el dictado no funcionará.

Ahora necesitas activar la función de **escritura por voz** propiamente dicha. Vuelve al buscador de configuración en la parte superior y escribe "voz". Te aparecerá una opción que dice "Configurar escritura por voz" o "Dictar texto mediante voz". Entra ahí y actívala.

Windows usa el atajo de teclado **Windows + H** para activar el dictado. Esto significa que en cualquier momento, cuando tengas el cursor en un campo de texto, presionas la tecla de Windows y la tecla H simultáneamente, y aparecerá una **barra flotante en la parte superior** de la pantalla.

Esa barra es tu indicador de que Windows está escuchando. A diferencia de Mac, el texto no aparece instantáneamente en el lugar donde tienes el cursor. En su lugar, **se va acumulando en esa barra superior** mientras hablas. Cuando dejas de hablar o detienes el dictado presionando nuevamente **Windows + H**, entonces todo el texto se inserta de golpe en el campo donde tenías el cursor.

Este comportamiento es diferente al de Mac, pero funciona igual de bien una vez te acostumbras. Es simplemente una cuestión de saber que el texto está siendo capturado en esa barra flotante antes de insertarse.

Un último paso importante en Windows: asegúrate de que el sistema tiene **acceso a tu micrófono**. Ve a Configuración, luego a Sistema, después a Sonido, y en la sección de Entrada verifica que tu micrófono esté seleccionado y funcionando. También revisa en Configuración de Privacidad que las aplicaciones tengan permiso para usar el micrófono. **Sin estos permisos, el dictado no podrá escucharte.**

[VIDEO:Fmofg-akMYQ:Tutorial de configuración del dictado en Windows]

### Alternativa: ChatGPT con dictado nativo

Además de la configuración del sistema operativo, existe una **alternativa que muchos profesionales encuentran más fiable y cómoda**: la **aplicación nativa de ChatGPT** para Windows y Mac.

Si descargas la aplicación oficial de ChatGPT directamente desde el sitio de OpenAI, tendrás acceso a un sistema de **dictado integrado** que funciona de forma muy fluida. La ventaja aquí es que no dependes del sistema operativo, sino de un **motor de transcripción optimizado** específicamente para interactuar con la inteligencia artificial.

En la aplicación de ChatGPT, verás un **icono de micrófono** directamente en la caja de texto. Pulsas ese icono, hablas, y cuando terminas vuelves a pulsar para detener. La transcripción suele ser **más precisa** que los sistemas nativos, especialmente si hablas con acentos o si alternas entre idiomas en una misma conversación.

Esta opción es particularmente útil si tu flujo de trabajo ya incluye ChatGPT como herramienta habitual. En lugar de dictar en un documento y luego copiar y pegar, **dictas directamente en el chat** donde vas a trabajar con la IA. Es un paso menos, menos fricción, más eficiencia.

**La recomendación es esta**: empieza con el sistema nativo de tu ordenador para entender el concepto y familiarizarte con el dictado. Una vez que lo integres en tu rutina, prueba la aplicación de ChatGPT y decide cuál te resulta más cómoda para tu forma de trabajar.`
  },
  {
    id: "ahora-tu",
    title: "AHORA TÚ",
    content: `La teoría está clara, pero **nada de esto tiene valor real hasta que lo pruebas tú mismo**. Así que vamos a hacer un ejercicio práctico ahora mismo, uno que te va a mostrar inmediatamente el poder de El Escriba y te va a dejar ese momento de revelación en el que piensas: **"Ah, ahora entiendo por qué esto cambia todo"**.

El ejercicio es deliberadamente sencillo para que no tengas que pensar en qué decir, solo en experimentar el proceso. Vamos a usar algo que ya conoces: **una receta de cocina que sepas preparar de memoria**.

### Paso 1: Elige tu receta

Piensa en una receta que conozcas bien. Puede ser algo tan simple como una tortilla de patatas, una pasta carbonara, tu plato favorito de toda la vida, lo que sea. Lo importante es que sea algo que puedas **explicar sin tener que pensar demasiado** en los detalles. Quiero que tu atención esté en el proceso de dictado, no en recordar ingredientes.

### Paso 2: Colócate en un campo de texto

Abre tu herramienta de inteligencia artificial favorita: **ChatGPT, Claude, Gemini**, la que uses habitualmente. Sitúa el cursor en la caja de texto donde normalmente escribirías tu pregunta o instrucción. No escribas nada todavía, solo asegúrate de que **el cursor esté ahí parpadeando**, listo para recibir texto.

### Paso 3: Activa tu método de dictado

Ahora activa El Escriba usando el método que configuraste antes. Si estás en Mac, **pulsa dos veces la tecla Función**. Si estás en Windows, presiona **Windows + H**. Si decidiste usar la app de ChatGPT, **pulsa el icono del micrófono**. Espera a ver el indicador visual de que el sistema está escuchando, ese círculo azul o esa barra flotante.

### Paso 4: Dicta la receta completa durante uno o dos minutos

Aquí viene la parte importante del ejercicio. Quiero que dictes la receta completa como si se la estuvieras explicando a un amigo que nunca la ha preparado. **No pienses demasiado en cómo suena, no intentes que sea perfecto**, simplemente habla de forma natural.

Antes de empezar, si estás en un espacio donde hay más gente o prefieres privacidad, silencia el micrófono de tu dispositivo o ponte unos auriculares. Esto es solo para tu comodidad, para que no te sientas cohibido.

**Empieza a hablar.** Explica los ingredientes que necesitas, los pasos de preparación, los trucos que has aprendido con el tiempo, cuánto tiempo lleva cada fase, consejos personales sobre cómo hacer que quede mejor. Habla durante **al menos uno o dos minutos**. Si te equivocas en algún momento, no pares, no vuelvas a empezar, simplemente di "me he equivocado" o "mejor dicho" y continúa. La inteligencia artificial va a entender el contexto perfectamente, no importan esos pequeños errores.

Puedes dejar pausas mientras hablas, puedes tomarte tu tiempo para pensar qué decir a continuación. El sistema esperará esas pausas naturales. **No hace falta que sea un monólogo perfecto sin respirar.**

### Paso 5: Revisa el texto generado

Una vez que termines de dictar, **detén el dictado** y observa el texto que apareció en la pantalla. Vas a ver toda tu explicación transcrita, con todas las palabras que dijiste. Probablemente habrá algún pequeño error aquí y allá, alguna palabra mal interpretada, alguna frase que suena rara porque al hablar usamos muletillas o nos repetimos. Eso es completamente normal.

Lee el texto rápidamente y corrige solo aquello que sea **realmente grave**, algo que cambie completamente el sentido de lo que quisiste decir. No pierdas tiempo puliendo cada frase, recuerda que la inteligencia artificial va a entender el contexto general sin problemas.

### Paso 6: Pide a la IA que estructure el contenido

Ahora viene la parte en la que combinas El Escriba con el poder de la inteligencia artificial. Debajo de tu transcripción, escribe o dicta esta instrucción: **"Convierte esta receta en formato paso a paso, numerado, y añade tiempos exactos aproximados para cada fase"**.

Envía el mensaje y observa lo que sucede. La IA va a tomar tu explicación hablada, natural y desestructurada, y la va a convertir en un **documento perfectamente organizado**, con pasos numerados, tiempos claros, ingredientes separados de la preparación. Todo eso en segundos.

### Paso 7: Prueba un giro adicional

Para que veas otro nivel de potencia, pídele ahora a la IA: **"Traduce esta receta al inglés manteniendo el formato"**. O al francés, o al alemán, o al idioma que prefieras.

Lo que acabas de hacer es esto: usaste tu lengua materna para expresarte de forma natural y cómoda durante dos minutos. Obtuviste una transcripción inmediata. La convertiste en un documento estructurado profesional. Y lo tradujiste a otro idioma. **Todo en menos de cinco minutos.**

### El momento revelador

Detente un momento y reflexiona sobre lo que acaba de pasar. Acabas de crear **contenido estructurado, profesional, traducido, en menos de cinco minutos**. Si hubieras tenido que escribir esa receta a mano, estructurarla bien, revisar la redacción y luego traducirla, te habría llevado fácilmente quince o veinte minutos, quizás más.

Esto no fue magia. Fue simplemente **eliminar la barrera entre tu pensamiento y el texto**. Hablaste de forma natural, algo que haces todos los días sin esfuerzo, y obtuviste un resultado que antes requería esfuerzo consciente y tiempo.

Ahora multiplica esto por todas las ocasiones en tu semana laboral donde necesitas escribir: **emails, informes, explicaciones técnicas, documentación de proyectos, notas de reuniones**. Cada vez que uses El Escriba, estás recuperando ese tiempo, estás haciendo tu comunicación más natural, estás reduciendo la fricción entre la idea y su ejecución.

**Este ejercicio con la receta era solo para que experimentes el concepto. Pero ya sabes aplicarlo a todo lo demás.**`
  }
];

export const sessions: Session[] = [
  {
    id: "session-1",
    title: "El Setup del Explorador Digital",
    status: "active",
    blocks: [
      {
        id: "block-1",
        title: "El Escriba Personal",
        sections: block1Sections
      },
      {
        id: "block-2",
        title: "El Cazador de Pantallas",
        sections: createSections("El Cazador de Pantallas")
      },
      {
        id: "block-3",
        title: "La Biblioteca de Comandos",
        sections: createSections("La Biblioteca de Comandos")
      },
      {
        id: "block-4",
        title: "El Transcriptor Multicanal",
        sections: createSections("El Transcriptor Multicanal")
      }
    ]
  },
  {
    id: "session-2",
    title: "El Colaborador Experto",
    status: "coming-soon",
    blocks: []
  },
  {
    id: "session-3",
    title: "El Creador Visual",
    status: "coming-soon",
    blocks: []
  },
  {
    id: "session-4",
    title: "El Integrador - Tu Primer Proyecto",
    status: "coming-soon",
    blocks: []
  }
];
