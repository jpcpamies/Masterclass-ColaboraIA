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

// Block 2 content from PDF
const block2Sections: Section[] = [
  {
    id: "problema",
    title: "EL PROBLEMA",
    content: `Déjame preguntarte algo: ¿cuántas veces esta semana has intentado explicarle algo a alguien, ya sea a un colega, a un cliente, o incluso a una herramienta de inteligencia artificial, y te has dado cuenta de que describir con palabras lo que estás viendo en tu pantalla es prácticamente imposible?

Piensa en la última vez que te encontraste con un error técnico en una aplicación. Seguramente viste un mensaje de error, quizás con quince líneas de código, varios números, referencias a archivos, todo mezclado en un formato específico. Ahora imagina que tienes que explicarle ese error a alguien por teléfono o por email. ¿Por dónde empiezas? ¿Describes el color del texto? ¿Intentas copiar línea por línea todo lo que ves? ¿Explicas la estructura visual del mensaje?

Lo mismo pasa cuando estás analizando el diseño de una página web. Ves colores específicos, una disposición de elementos, espacios entre secciones, jerarquías visuales, tipografías. Intentar describir todo eso con palabras es como intentar explicar una sinfonía usando solo gestos. Puedes dar una idea general, pero pierdes completamente los matices, los detalles que realmente importan.

O quizás necesitas analizar una tabla de datos compleja que encontraste en un informe. La tabla tiene columnas, filas, códigos de color, fórmulas, relaciones entre datos. Escribir una descripción textual de esa tabla te llevaría diez minutos y, aun así, quien la lea no va a captar la estructura completa. Vas a perder información crítica en la traducción.

Aquí está el problema real: vivimos en un mundo visual, trabajamos con interfaces visuales, consumimos información visual, pero cuando necesitamos comunicar lo que vemos, especialmente a herramientas de inteligencia artificial, nos vemos obligados a convertir todo en texto. Y en esa conversión, **perdemos contexto, perdemos precisión, perdemos tiempo**.

Esta brecha entre lo visual y lo textual no es solo una incomodidad, es una **barrera real** que te hace menos eficiente. Cada vez que tienes que describir algo que estás viendo, estás añadiendo fricción a tu flujo de trabajo. Estás gastando energía mental en traducir imágenes a palabras, cuando podrías estar usando esa energía en resolver el problema real.

Además, hay algo más frustrante. Cuando finalmente logras describir lo que ves con palabras, la persona o la inteligencia artificial que recibe tu descripción tiene que hacer el proceso inverso: convertir tus palabras en una imagen mental. Y en ese proceso de ida y vuelta, **casi siempre se pierde información crítica**. Lo que tú viste no es exactamente lo que la otra persona imagina.

Entonces, ¿qué pasaría si pudieras simplemente **mostrar lo que ves**? ¿Qué pasaría si pudieras capturar exactamente lo que hay en tu pantalla, con todos los detalles visuales intactos, y compartirlo instantáneamente con quien necesite verlo, incluyendo tu herramienta de inteligencia artificial favorita?

**Esto es exactamente lo que vas a desbloquear ahora: la capacidad de convertir cualquier cosa visual en información que puedes comunicar sin pérdida de contexto.**`
  },
  {
    id: "solucion",
    title: "LA SOLUCIÓN",
    content: `**El Observador** es tu capacidad de capturar cualquier cosa que veas en tu pantalla y convertirla en una imagen que puedes compartir, analizar o procesar con inteligencia artificial. No estamos hablando de hacer capturas de pantalla de vez en cuando para guardarlas en una carpeta, estamos hablando de **integrar la captura visual como parte fundamental de tu flujo de trabajo diario**.

La clave aquí no es solo capturar, sino capturar exactamente lo que necesitas, de la forma más eficiente posible, y luego usar esa captura de forma productiva. Déjame mostrarte **tres casos de uso concretos** donde El Observador va a transformar tu forma de trabajar con información visual.

### Caso 1: Capturas selectivas para análisis técnico instantáneo

Imagina que estás trabajando en un proyecto y te encuentras con un mensaje de error en tu código. El error aparece en la consola de desarrollo con múltiples líneas de información: el tipo de error, la línea específica donde ocurrió, el stack trace completo, quizás algunos valores de variables. Todo eso está ahí en tu pantalla, perfectamente estructurado visualmente.

Antes de conocer El Observador, probablemente intentarías copiar el texto del error, pegarlo en ChatGPT o Claude, y esperar que la inteligencia artificial pudiera entenderlo sin ver el contexto visual completo. A veces funciona, pero muchas veces **pierdes información importante**: el color que indica el tipo de error, la jerarquía visual de la información, detalles secundarios que no copiaste porque parecían irrelevantes.

Con El Observador, activas la captura selectiva, seleccionas exactamente la región de la pantalla donde está el error completo, y en **dos segundos** tienes una imagen perfecta. Abres tu herramienta de inteligencia artificial, pegas la imagen, y escribes o dictas: **"¿Qué significa este error y cómo lo soluciono?"**. La IA ve exactamente lo mismo que tú estás viendo, con todos los detalles visuales intactos, y puede darte una respuesta mucho más precisa y útil.

Este mismo proceso funciona para analizar diseños de interfaces, revisar informes con gráficos complejos, examinar configuraciones de software, o cualquier situación donde la información visual sea más rica que su descripción textual. **Eliminas completamente la necesidad de traducir visual a textual** y luego de vuelta a visual. Vas directo al punto.

### Caso 2: Páginas web completas para análisis de estructura y contenido

Ahora imagina que estás investigando cómo estructuran el contenido los líderes de tu sector. Encuentras una landing page brillante, una página de producto excepcionalmente bien diseñada, o un artículo extenso con una jerarquía visual perfecta. Quieres analizar esa página completa: no solo la primera sección visible, sino **todo el contenido desde arriba hasta abajo**, incluyendo cómo fluye la información, cómo se usan los espacios, qué llamadas a la acción aparecen y dónde.

Si intentas hacer capturas normales con el método tradicional, te encontrarás con un problema: solo capturas lo que cabe en tu pantalla visible. Tendrías que hacer cinco, diez, quince capturas individuales mientras haces scroll, luego intentar explicar cómo se relacionan entre sí, o peor aún, intentar describirle a la IA la estructura completa con palabras.

Con El Observador y su capacidad de **captura de páginas completas**, haces un clic, esperas unos segundos mientras la herramienta hace scroll automático capturando todo, y obtienes **una imagen única que contiene la página entera**. Todo el contenido, toda la estructura, todos los detalles visuales, en un solo archivo.

Luego llevas esa captura a tu inteligencia artificial y le preguntas: **"Analiza la estructura de esta página, ¿cómo organiza la información? ¿Qué elementos usa para guiar la atención del usuario?"**. O le pides: **"Compara esta página con nuestra landing actual, ¿qué estamos haciendo diferente?"**. La IA puede ver la página exactamente como la verías tú, solo que con la ventaja de poder procesar toda esa información visual en segundos y darte un análisis estructurado.

Este método es especialmente poderoso cuando estás haciendo **investigación de mercado, análisis competitivo**, o cuando necesitas extraer información de artículos largos que combinan texto con elementos visuales complejos. En lugar de copiar texto, perder el formato, o intentar describir gráficos y esquemas, **capturas todo de una vez** y trabajas con la imagen completa.

### Caso 3: Comunicación visual en equipos y con clientes

Aquí hay un caso que probablemente te suena familiar. Estás en una videollamada con tu equipo o con un cliente, están revisando un documento compartido o una presentación, y alguien hace un comentario sobre un elemento específico de la pantalla. Dices "este botón de aquí", o "esta sección de la propuesta", y la otra persona no está segura de a qué te refieres exactamente.

Lo que haces normalmente es intentar describir con más detalle: "el botón azul de la esquina superior derecha, no ese, el otro, el que dice 'Siguiente'". **Pierdes treinta segundos en esa danza de referencias vagas**. Si la reunión es por email en lugar de videollamada, esa danza se multiplica por diez.

Con El Observador, haces una captura selectiva del elemento exacto al que te refieres, la compartes en el chat de la reunión o la adjuntas al email, y añades tu comentario: **"Este botón debería cambiar de color cuando el usuario pasa el cursor"**. Todo el mundo ve exactamente lo que tú ves, no hay ambigüedad, no hay pérdida de tiempo en aclaraciones. La comunicación se vuelve instantáneamente más precisa y más rápida.

Este mismo principio se aplica cuando estás dando feedback sobre diseños, cuando necesitas reportar bugs a tu equipo técnico, cuando estás documentando procesos, o cuando simplemente necesitas mostrarle algo específico a alguien sin tener que explicarlo con palabras.

### El denominador común

Lo que tienen en común estos tres casos es esto: **eliminas la fricción entre lo que ves y lo que comunicas**. No hay traducción de visual a textual, no hay pérdida de contexto, no hay ambigüedad. Ves, capturas, compartes, resuelves. Es así de directo.`
  },
  {
    id: "implementar",
    title: "CÓMO IMPLEMENTARLO",
    content: `Ahora vamos a activar El Observador en tu sistema. Dependiendo de si usas **Mac o Windows**, los métodos nativos son diferentes, pero ambos son igual de potentes una vez que sabes cómo usarlos. Además, vas a aprender a usar una extensión específica para capturar páginas web completas, algo que ningún sistema operativo hace de forma nativa pero que es extraordinariamente útil.

### Capturas selectivas en Mac

Si trabajas con Mac, tienes la suerte de tener un **sistema de capturas de pantalla muy robusto** integrado directamente en el sistema operativo. No necesitas instalar nada adicional, solo necesitas conocer los atajos de teclado correctos y entender qué hace cada uno.

El sistema de Mac te ofrece **tres tipos principales de captura**, cada uno con su atajo específico. Vamos a verlos uno por uno para que entiendas cuándo usar cada método.

**Captura de pantalla completa**: Presiona **Command + Shift + 3**. Esto captura absolutamente todo lo que hay visible en tu pantalla en ese momento. Todas las ventanas, la barra de menú superior, el dock si está visible, todo. Es el método más rápido cuando necesitas documentar el estado completo de tu escritorio.

**Captura de selección libre**: Presiona **Command + Shift + 4**. Tu cursor se convierte en una cruz con coordenadas, y puedes arrastrar para seleccionar exactamente el área rectangular que quieres capturar. Este es el método que vas a usar el **noventa por ciento del tiempo**, porque te da control total sobre qué capturas. Puedes seleccionar un párrafo específico, un cuadro de error, una sección de una tabla, lo que necesites.

**Captura de ventana específica**: Presiona **Command + Shift + 4**, y luego, sin hacer clic, presiona la **barra espaciadora**. Tu cursor cambia de la cruz a un icono de cámara. Ahora, cuando mueves el cursor sobre diferentes ventanas abiertas, esas ventanas se iluminan en azul. Haz clic sobre la ventana que quieres capturar, y Mac captura esa ventana completa con un detalle adicional muy elegante: **añade la sombra característica de las ventanas de Mac** alrededor de la captura. Esto hace que las capturas se vean profesionales y claras, especialmente cuando las compartes en presentaciones o documentación.

Todas estas capturas se guardan automáticamente en tu **escritorio** con un nombre que incluye la fecha y hora exactas. Si prefieres que se guarden en otra ubicación, puedes cambiar esto abriendo la aplicación de Captura de Pantalla (búscala con Spotlight), yendo a las opciones, y seleccionando una carpeta diferente.

Hay un detalle adicional útil en Mac: cuando haces una captura, aparece una **miniatura flotante en la esquina inferior derecha** de tu pantalla durante unos segundos. Si haces clic en esa miniatura inmediatamente, se abre un **editor rápido** donde puedes añadir anotaciones, recortar la imagen, o compartirla directamente sin tener que buscar el archivo en el escritorio. Es un atajo muy conveniente cuando necesitas editar algo rápido antes de compartir.

[VIDEO:PLACEHOLDER_ID:Tutorial de configuración del Observador en Mac]

### Capturas selectivas en Windows

Si trabajas con Windows 11, el sistema operativo ha mejorado mucho en este aspecto en los últimos años. Tienes una herramienta llamada **Recorte** (o Snipping Tool en inglés) que es muy potente y fácil de usar.

Para activar el Recorte, presiona **Windows + Shift + S**. La pantalla se oscurece ligeramente y aparece una pequeña barra de herramientas en la parte superior central. Esta barra te ofrece cuatro tipos de captura:

**Recorte rectangular**: Es el primero de los iconos en la barra. Te permite arrastrar para seleccionar un área rectangular, exactamente como funciona Command + Shift + 4 en Mac. Es el método que usarás más frecuentemente.

**Recorte de forma libre**: El segundo icono. Te permite dibujar una forma irregular con el cursor. Útil cuando necesitas capturar algo que no encaja en un rectángulo perfecto, aunque en la práctica se usa menos.

**Recorte de ventana**: El tercer icono. Similar a la función de Mac con barra espaciadora. Mueves el cursor sobre una ventana abierta, esta se resalta, y haces clic para capturarla completa.

**Recorte de pantalla completa**: El cuarto icono. Captura toda la pantalla visible instantáneamente.

Una vez que haces la captura con cualquiera de estos métodos, la imagen **se copia al portapapeles automáticamente** y también aparece una **notificación en la esquina inferior derecha**. Si haces clic en esa notificación, se abre la aplicación de Recorte con tu captura, donde puedes añadir anotaciones, dibujar, resaltar texto, o guardar la imagen en una ubicación específica.

Si no haces clic en la notificación y simplemente pegas (Ctrl + V) en cualquier aplicación, como un chat, un email, o tu herramienta de IA, la captura se pega directamente. **No necesitas guardarla como archivo** si solo la vas a usar una vez para compartirla.

[VIDEO:PLACEHOLDER_ID:Tutorial de configuración del Observador en Windows]

### Capturar páginas web completas

Ahora viene la parte más potente de El Observador: la capacidad de capturar **páginas web completas**, desde arriba hasta abajo, en una sola imagen. Esto no lo hace ningún sistema operativo de forma nativa, así que necesitamos usar una extensión específica.

La extensión que recomiendo se llama **GoFullPage** y está disponible tanto para **Google Chrome** como para **Microsoft Edge**. Es gratuita, funciona de forma extremadamente confiable, y es muy sencilla de usar.

**Instalación en Chrome**:

Ve a la Chrome Web Store (puedes buscar "Chrome Web Store" en Google o escribir chrome.google.com/webstore en tu navegador). Una vez ahí, busca **"GoFullPage"**. Verás la extensión oficial, que tiene un icono de cámara con una flecha hacia abajo. Haz clic en **"Añadir a Chrome"** y luego confirma haciendo clic en **"Añadir extensión"**.

Aparecerá un icono de la extensión en la barra de herramientas de Chrome, arriba a la derecha, junto a otros iconos de extensiones. Si no lo ves, haz clic en el icono de **puzzle** (Extensiones) y ahí encontrarás GoFullPage. Puedes hacer clic en el icono de chincheta para fijarlo a la barra de herramientas y tenerlo siempre visible.

**Instalación en Edge**:

El proceso es prácticamente idéntico. Ve a la tienda de complementos de Edge (edge.microsoft.com/addons), busca **"GoFullPage"**, y haz clic en **"Obtener"**. La extensión se instalará y aparecerá en la barra de herramientas superior.

**Cómo usarla**:

Una vez instalada, el uso es extremadamente simple. Cuando estés en una página web que quieras capturar completa, haz clic en el **icono de GoFullPage** en la barra de herramientas. La extensión comenzará automáticamente a hacer scroll por toda la página, capturando cada sección. Verás un indicador visual de progreso mientras trabaja.

Cuando termina, se abre automáticamente una nueva pestaña mostrándote la **captura completa** de la página. Desde ahí puedes descargar la imagen en formato PNG o PDF, o puedes copiarla directamente al portapapeles para pegarla donde necesites.

Este proceso normalmente toma entre **cinco y quince segundos** dependiendo de lo larga que sea la página. Es completamente automático, no tienes que hacer nada más que esperar.

**Caso de uso práctico**: Imagina que encuentras un artículo brillante sobre tu sector, o una landing page perfectamente diseñada que quieres analizar. En lugar de hacer diez capturas de pantalla individuales y luego intentar explicarle a la IA cómo se relacionan, haces **un clic**, esperas unos segundos, y tienes la página completa en una imagen. La llevas a ChatGPT, Claude, o tu IA favorita, y le dices: **"Analiza esta página, identifica las mejores prácticas de diseño y redacción que usa"**. La IA ve la página exactamente como tú la ves, completa, y puede darte un análisis mucho más profundo y útil.

[VIDEO:PLACEHOLDER_ID:Tutorial de capturas de página completa en Mac]

[VIDEO:PLACEHOLDER_ID:Tutorial de capturas de página completa en Windows]`
  },
  {
    id: "ahora-tu",
    title: "AHORA TÚ",
    content: `La teoría está clara, pero **nada de esto tiene valor real hasta que lo pruebas tú mismo**. Así que vamos a hacer un ejercicio práctico ahora mismo, uno que te va a mostrar inmediatamente el poder de El Observador y te va a dejar ese momento de revelación en el que piensas: **"Ah, ahora entiendo por qué esto cambia todo"**.

### Captura tu primera página completa y analízala

Vamos a hacer algo muy concreto que combina todo lo que acabas de aprender: capturar una página web completa y pedirle a la inteligencia artificial que la analice para extraer insights útiles.

### Paso 1: Encuentra una página para analizar

Ve a Google y busca algo relacionado con tu profesión o sector. Puede ser un término técnico, una tendencia de tu industria, o una pregunta específica que tengas. Por ejemplo, si trabajas en marketing digital, podrías buscar **"mejores prácticas de landing pages 2024"**. Si trabajas en gestión de proyectos, podrías buscar **"metodologías ágiles explicadas"**.

Haz clic en uno de los primeros resultados que parezca un **artículo extenso y bien estructurado**. Queremos algo que tenga múltiples secciones, imágenes, gráficos, listas, subtítulos. Cuanto más compleja sea la página visualmente, mejor para este ejercicio.

### Paso 2: Captura la página completa con GoFullPage

Ahora que estás en esa página, **haz clic en el icono de GoFullPage** en la barra de herramientas de tu navegador. Observa cómo la extensión empieza a hacer scroll automáticamente, capturando cada sección de la página desde arriba hasta abajo.

Espera a que termine. Cuando lo haga, se abrirá una nueva pestaña con la **captura completa** de la página. Vas a ver toda la página, desde el título hasta el footer, en una sola imagen continua. **Descarga esa imagen** haciendo clic en el botón de descarga que aparece en la parte superior de la pestaña.

### Paso 3: Lleva la captura a tu inteligencia artificial

Abre ChatGPT, Claude, Gemini, o tu herramienta de IA favorita. **Sube la imagen** que acabas de descargar. Puedes arrastrarla y soltarla directamente en la ventana de chat, o usar el botón de adjuntar archivo.

Una vez que la imagen esté cargada, escribe o dicta la siguiente instrucción: **"Analiza esta página web. Identifica la estructura de contenido que usa, cómo organiza la información, qué elementos visuales utiliza para guiar la atención del lector, y dame tres recomendaciones sobre cómo podría aplicar estas técnicas en mi propio contenido."**

### Paso 4: Observa el análisis

Envía el mensaje y observa lo que sucede. La inteligencia artificial va a procesar la imagen completa de la página, va a identificar la **jerarquía de encabezados**, el uso de **listas y bullets**, la **disposición de imágenes**, el **formato de texto**, los **llamados a la acción**, todo.

En cuestión de segundos, vas a recibir un **análisis estructurado** que identifica exactamente cómo está construida esa página y por qué funciona. Vas a obtener insights que te habrían tomado veinte minutos identificar manualmente, si es que los hubieras identificado todos.

### Paso 5: Profundiza con una segunda pregunta

Ahora que tienes el análisis básico, prueba a profundizar. Escribe algo como: **"De los tres elementos más efectivos que identificaste, ¿cuál crees que sería más fácil de implementar en un artículo sobre [tu tema específico]? Dame un ejemplo concreto."**

La IA va a tomar el análisis anterior y darte una **recomendación práctica y específica** que puedes aplicar inmediatamente en tu propio trabajo. No es teoría genérica, es una aplicación concreta basada en el análisis visual de una página real.

### Paso 6: Haz una captura selectiva de tu elemento favorito

Ahora vuelve a la página web original que analizaste. Identifica visualmente **el elemento que más te gustó**: puede ser un gráfico, un diseño de encabezado, una lista con iconos, una sección de testimonios, lo que sea.

Usa el método de captura selectiva que aprendiste antes. En Mac, **Command + Shift + 4** y selecciona el área. En Windows, **Windows + Shift + S** y selecciona rectangular.

Captura solo ese elemento específico. Luego pégalo en tu chat con la IA y escribe: **"¿Cómo recrearías este elemento usando HTML y CSS básico? Dame el código."**

En segundos, la IA va a darte el **código exacto** para recrear ese elemento. Si no sabes programar, puedes pedirle que te lo explique de forma visual, o que te diga qué herramienta de diseño podrías usar para hacer algo similar sin código.

### El momento revelador

Detente un momento y reflexiona sobre lo que acabas de hacer en **menos de diez minutos**:

Encontraste contenido relevante de tu sector.

Capturaste una página completa sin esfuerzo.

Obtuviste un **análisis profesional** de su estructura y efectividad.

Recibiste **recomendaciones personalizadas** sobre cómo aplicar esas técnicas.

Identificaste un elemento específico y obtuviste el **código para replicarlo**.

Todo esto sin tener que escribir descripciones largas, sin tener que copiar y pegar texto perdiendo formato, sin tener que hacer diez capturas separadas. **Simplemente mostraste lo que veías**, y la inteligencia artificial hizo el resto.

**Esto no es un ejercicio aislado.** Este mismo proceso lo puedes aplicar para:

Analizar páginas de la competencia y extraer sus mejores prácticas.

Documentar errores técnicos con capturas precisas para tu equipo.

Estudiar diseños de interfaces que admiras.

Crear reportes visuales de investigación de mercado.

Capturar y analizar tablas de datos complejas.

Comunicarte con precisión visual en lugar de descripciones vagas.

La barrera entre lo que ves y lo que comunicas **acaba de desaparecer**. Ahora sabes usar El Observador, y esto va a cambiar la forma en que trabajas con información visual para siempre.`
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
        title: "El Observador",
        sections: block2Sections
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
