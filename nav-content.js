/* Contenido de "Fiesta Navideña": preguntas fáciles, palabras de mímica y votaciones. */
window.NAV = (function () {
  // [emoji, pregunta, respuesta correcta, [3 incorrectas]]
  var TRIVIA = [
    ['🦌', '¿Qué animales tiran del trineo de Papá Noel?', 'Renos', ['Caballos', 'Perros', 'Ovejas']],
    ['🎄', '¿Qué se decora en Navidad con luces y bolas de colores?', 'El árbol de Navidad', ['La nevera', 'El carro', 'La escoba']],
    ['🎅', '¿De qué color es el traje de Papá Noel?', 'Rojo', ['Azul', 'Verde', 'Amarillo']],
    ['⭐', '¿Qué se pone en la punta del árbol de Navidad?', 'Una estrella', ['Un zapato', 'Una pelota', 'Una cuchara']],
    ['🔔', 'Completa la canción: "Jingle ..."', 'Bells', ['Boots', 'Birds', 'Bananas']],
    ['🌙', '¿Qué día es Nochebuena?', '24 de diciembre', ['1 de enero', '14 de febrero', '31 de octubre']],
    ['🎁', '¿Qué se abre en Navidad con mucha emoción?', 'Los regalos', ['Las ventanas', 'Los zapatos', 'Las mochilas']],
    ['🥣', '¿Qué postre se come con buñuelos en Colombia en diciembre?', 'Natilla', ['Helado de pizza', 'Sopa de fideos', 'Ensalada']],
    ['🕯️', '¿Qué se prende el 7 de diciembre en Colombia?', 'Las velitas', ['Los volcanes', 'Las lámparas de lava', 'Los fogones']],
    ['⛄', '¿Con qué se hace un muñeco de nieve?', 'Con nieve', ['Con arena', 'Con agua', 'Con papel']],
    ['🧝', '¿Quiénes ayudan a Papá Noel a hacer los juguetes?', 'Los elfos', ['Los dragones', 'Los piratas', 'Los dinosaurios']],
    ['🍪', '¿Qué les dejan los niños a Papá Noel para comer?', 'Galletas y leche', ['Pizza y soda', 'Sopa y arroz', 'Helado y pasta']],
    ['🎶', 'Los villancicos son canciones de...', 'Navidad', ['Cumpleaños', 'Halloween', 'Carnaval']],
    ['💚', '¿Qué personaje verde y gruñón quería robarse la Navidad?', 'El Grinch', ['Shrek', 'Hulk', 'Yoda']],
    ['🔴', '¿Qué reno tiene la nariz roja y brillante?', 'Rodolfo', ['Pedro', 'Manuel', 'Rigoberto']],
    ['🏙️', '¿Cuál es la capital de Colombia?', 'Bogotá', ['Cali', 'Medellín', 'Cartagena']],
    ['🗼', '¿En qué país está la Torre Eiffel?', 'Francia', ['Italia', 'México', 'Japón']],
    ['🐘', '¿Cuál es el animal terrestre más grande?', 'El elefante', ['El gato', 'El perro', 'El conejo']],
    ['🌈', '¿Cuántos colores tiene el arcoíris?', '7', ['3', '5', '12']],
    ['🪐', '¿Qué planeta tiene anillos muy famosos?', 'Saturno', ['Marte', 'La Tierra', 'Venus']],
    ['🐝', '¿Qué animal produce la miel?', 'La abeja', ['La hormiga', 'La mariposa', 'La mosca']],
    ['🍌', '¿De qué color es una banana madura?', 'Amarillo', ['Morado', 'Azul', 'Rosado']],
    ['➕', '¿Cuánto es 5 + 5?', '10', ['8', '12', '15']],
    ['🌞', '¿Qué astro nos da luz y calor de día?', 'El Sol', ['La Luna', 'Un cometa', 'Una nube']],
    ['🐶', '¿Qué animal dice "guau"?', 'El perro', ['El gato', 'La vaca', 'El pato']],
    ['🐮', '¿Qué animal nos da la leche?', 'La vaca', ['La gallina', 'El pez', 'La serpiente']],
    ['⚽', '¿Cuántos jugadores tiene un equipo de fútbol en la cancha?', '11', ['5', '7', '15']],
    ['🍎', '¿Qué fruta dicen que mantiene lejos al doctor?', 'La manzana', ['La papaya', 'La piña', 'El limón']],
    ['🌊', '¿Cuál es el océano más grande del mundo?', 'Pacífico', ['Atlántico', 'Índico', 'Ártico']],
    ['🎂', '¿Qué se sopla en un cumpleaños?', 'Las velas', ['El teléfono', 'La mesa', 'La puerta']],
    ['🧊', 'El hielo es agua en estado...', 'Sólido', ['Líquido', 'Gaseoso', 'Musical']],
    ['📅', '¿Cuántos meses tiene un año?', '12', ['10', '11', '13']],
    ['🏠', '¿Por dónde dicen que entra Papá Noel a las casas?', 'Por la chimenea', ['Por el garaje', 'Por la lavadora', 'Por el desagüe']],
    ['🧦', '¿Dónde se cuelgan los regalitos en algunas casas?', 'En las medias navideñas', ['En el microondas', 'En la lavadora', 'En el inodoro']],
    ['🗓️', '¿Cuántos días tiene diciembre?', '31', ['30', '28', '29']],
    ['🐧', '¿Dónde viven los pingüinos?', 'Donde hace mucho frío', ['En el desierto', 'En la selva caliente', 'En un volcán']],
    ['🎤', '¿Cómo se llama la persona que canta?', 'Cantante', ['Panadero', 'Bombero', 'Piloto']],
    ['🕷️', '¿Cuántas patas tiene una araña?', '8', ['6', '4', '10']],
    ['🌲', '¿Qué árbol se usa más como árbol de Navidad?', 'El pino', ['La palma', 'El cactus', 'El bambú']],
    ['🧣', '¿Qué te pones cuando hace mucho frío?', 'Bufanda y abrigo', ['Traje de baño', 'Sandalias', 'Gafas de sol']],
    ['🎅', 'Papá Noel siempre se ríe diciendo...', '¡Jo, jo, jo!', ['¡Miau miau!', '¡Muuu!', '¡Pío pío!']],
    ['🥶', '¿Qué estación del año es la más fría?', 'Invierno', ['Verano', 'Primavera', 'Carnaval']],
    ['🍬', '¿Qué dulce navideño con rayas rojas y blancas tiene forma de bastón?', 'Bastón de caramelo', ['Chicle de sandía', 'Gomita de oso', 'Chocolatina']],
    ['🎆', '¿Qué se celebra el 31 de diciembre?', 'Fin de año', ['El Día del Trabajo', 'Halloween', 'El Día de la Madre']],
    ['🥕', '¿Qué lleva un muñeco de nieve de nariz?', 'Una zanahoria', ['Un zapato', 'Una moneda', 'Una cuchara']],
    ['🍇', '¿Qué fruta se come con 12 deseos en Año Nuevo?', 'Uvas', ['Sandías', 'Cocos', 'Mangos']],
    ['🎹', '¿Qué instrumento tiene teclas blancas y negras?', 'El piano', ['La flauta', 'El tambor', 'La trompeta']]
  ];
  // [emoji, palabra]
  var MIMICA = [
    ['🐧', 'Pingüino'], ['🦖', 'Dinosaurio'], ['🐒', 'Mono'], ['🐘', 'Elefante'], ['🦘', 'Canguro'], ['🐔', 'Gallina'],
    ['🦆', 'Pato'], ['🐍', 'Serpiente'], ['🐻', 'Oso'], ['🐸', 'Rana'], ['🏊', 'Nadar'], ['🛌', 'Dormir'],
    ['🍕', 'Comer pizza'], ['🎸', 'Tocar guitarra'], ['⚽', 'Jugar fútbol'], ['🚿', 'Bañarse'], ['🤧', 'Estornudar'],
    ['😂', 'Reír a carcajadas'], ['🦸', 'Superhéroe'], ['🤖', 'Robot'], ['👻', 'Fantasma'], ['🎅', 'Papá Noel'],
    ['🦌', 'Reno'], ['⛄', 'Muñeco de nieve'], ['🎁', 'Abrir un regalo'], ['🎄', 'Decorar el árbol'], ['💃', 'Bailar'],
    ['🚗', 'Conducir'], ['🧹', 'Barrer'], ['🎤', 'Cantar']
  ];
  // [emoji, pregunta]
  var VOTO = [
    ['🍪', '¿Quién se comería todas las galletas de Navidad?'], ['🎅', '¿Quién sería el mejor Papá Noel?'],
    ['😴', '¿Quién se duerme primero en Nochebuena?'], ['💃', '¿Quién baila más en la fiesta?'],
    ['😂', '¿Quién cuenta los mejores chistes?'], ['🎁', '¿Quién abre los regalos más rápido?'],
    ['🎶', '¿Quién canta villancicos más fuerte?'], ['🦌', '¿Quién sería el mejor reno?'],
    ['🎄', '¿Quién decora mejor el árbol?'], ['😈', '¿Quién es el más travieso?'],
    ['🤣', '¿Quién tiene la risa más contagiosa?'], ['🥣', '¿Quién se comería toda la natilla?'],
    ['🧝', '¿Quién sería el mejor elfo ayudante?'], ['🌟', '¿A quién le tocaría el mejor regalo?'],
    ['📸', '¿Quién sale mejor en las fotos?'], ['🎭', '¿Quién es el mejor actor o actriz?']
  ];
  // [emoji, reto para actuar frente a todos]
  var RETOS = [
    ['🦌', 'Baila como un reno durante 10 segundos'], ['🎅', 'Haz tu mejor imitación de Papá Noel'], ['🤖', 'Canta un villancico con voz de robot'],
    ['🐧', 'Camina como un pingüino por la sala'], ['⛄', 'Actúa como un muñeco de nieve que se derrite'], ['😂', 'Cuenta un chiste navideño'],
    ['🧝', 'Imita a un elfo con muchísimo trabajo'], ['🎁', 'Actúa como un regalo que no quiere ser abierto'], ['🎄', 'Posa como el árbol de Navidad más elegante'],
    ['😲', 'Haz tu cara de sorpresa al abrir el mejor regalo'], ['📺', 'Presenta las noticias de la Navidad como reportero'], ['💃', 'Inventa un baile de Año Nuevo']
  ];
  // [emoji, pregunta, [4 opciones]] sin respuesta correcta: gana la mayoría
  var MENTE = [
    ['🎁', '¿Cuál es el mejor regalo?', ['Videojuegos', 'Ropa', 'Juguetes', 'Dinero']], ['🍽️', '¿Qué es lo mejor de la cena?', ['El postre', 'El plato fuerte', 'Las galletas', 'La bebida']],
    ['🎶', '¿Qué no puede faltar en Navidad?', ['Villancicos', 'Luces', 'El árbol', 'La familia']], ['⏰', '¿A qué hora se abren los regalos?', ['A medianoche', 'Al amanecer', 'Después de cenar', 'Apenas se pueda']],
    ['🌡️', '¿Qué clima prefieres en Navidad?', ['Con nieve', 'Con sol', 'Con lluvia', 'Con brisa']], ['🥣', '¿Qué postre elegirías?', ['Natilla', 'Buñuelos', 'Galletas', 'Helado']],
    ['🎄', '¿Cuándo se arma el árbol?', ['En noviembre', 'Primera semana de diciembre', 'El 24', 'Nunca']], ['🧦', '¿Qué es el peor regalo?', ['Calcetines', 'Una agenda', 'Un jabón', 'Una corbata']],
    ['🐾', '¿Qué mascota sería el mejor reno?', ['Un perro', 'Un gato', 'Un caballo', 'Un conejo']], ['🎬', '¿Qué plan es mejor?', ['Ver películas', 'Jugar juegos', 'Bailar', 'Cantar']]
  ];
  // Preguntas de respuesta escrita (sin opciones): [emoji, pregunta, [respuestas aceptadas]]
  var ESCRIBE = [
    ["\ud83e\udde0", "¿Qué escritor inglés publicó “Cuento de Navidad” en 1843, con el avaro Scrooge?", ["dickens", "charles dickens"]],
    ["\ud83e\udde0", "¿Cómo se llama el socio fallecido de Scrooge que se le aparece como fantasma?", ["marley", "jacob marley"]],
    ["\ud83e\udde0", "¿Cuál de los Reyes Magos suele representarse llevando el oro?", ["melchor"]],
    ["\ud83e\udde0", "¿Cuál de los Reyes Magos suele representarse llevando el incienso?", ["gaspar"]],
    ["\ud83e\udde0", "¿Cuál de los Reyes Magos suele representarse llevando la mirra?", ["baltasar"]],
    ["\ud83e\udde0", "¿En qué ciudad nació Jesús según la tradición cristiana?", ["belen"]],
    ["\ud83e\udde0", "¿Cuántos días dura la Navidad en la canción de “los doce días”? Escribe el número", ["12", "doce"]],
    ["\ud83e\udde0", "¿Qué ciudad alemana es famosa por su Christkindlmarkt, uno de los mercados navideños más antiguos?", ["nuremberg", "nurnberg", "nuernberg", "norimberga"]],
    ["\ud83e\udde0", "¿Qué compositor ruso escribió el ballet “El cascanueces”?", ["chaikovski", "tchaikovsky", "tchaikovski", "chaikovsky"]],
    ["\ud83e\udde0", "¿Qué país regala cada año el gran abeto de Trafalgar Square, en Londres?", ["noruega"]],
    ["\ud83e\udde0", "¿Qué dulce navideño español de almendra y azúcar es típico de Toledo?", ["mazapan", "el mazapan"]],
    ["\ud83e\udde0", "¿Qué película de 1990 muestra a un niño solo en casa defendiéndose de dos ladrones? (cualquiera de sus títulos)", ["solo en casa", "mi pobre angelito", "home alone"]],
    ["\ud83e\udde0", "¿Cuántos renos tiene Santa contando a Rodolfo?", ["9", "nueve"]],
    ["\ud83e\udde0", "¿Cuántas velas tiene normalmente la corona de Adviento?", ["4", "cuatro"]],
    ["\ud83e\udde0", "¿De qué ciudad italiana es originario el panettone?", ["milan"]],
    ["\ud83e\udde0", "¿Cómo se llama el pueblo del Grinch en el cuento del Dr. Seuss?", ["whoville", "villa quien", "quienville", "quien ville", "villaquien"]],
    ["\ud83e\udde0", "¿Qué personaje de Dickens dice “¡Bah, paparruchas!”?", ["scrooge", "ebenezer scrooge", "ebenezer"]],
    ["\ud83e\udde0", "¿En qué año apareció por primera vez el Santa rojo de Coca-Cola ilustrado por Haddon Sundblom?", ["1931"]],
    ["\ud83e\udde0", "¿Qué día de diciembre se celebra el Día de los Santos Inocentes en Colombia?", ["28", "veintiocho"]],
    ["\ud83e\udde0", "¿Con qué nombre se conoce a Papá Noel en los Países Bajos?", ["sinterklaas", "san nicolas"]],
    ["\ud83e\udde0", "Cuanto más me quitas, más grande me hago. ¿Qué soy?", ["hueco", "agujero", "un hueco", "un agujero", "el hueco"]],
    ["\ud83e\udde0", "Tengo ciudades pero no casas, montañas pero no árboles y agua pero no peces. ¿Qué soy?", ["mapa", "un mapa", "el mapa"]],
    ["\ud83e\udde0", "¿Qué se rompe cada vez que lo nombras?", ["silencio", "el silencio"]],
    ["\ud83e\udde0", "¿Cuál es el único mamífero capaz de volar de verdad?", ["murcielago", "el murcielago"]],
    ["\ud83e\udde0", "¿Cuántos corazones tiene un pulpo?", ["3", "tres"]],
    ["\ud83e\udde0", "¿Cuál es la capital de Australia?", ["canberra"]],
    ["\ud83e\udde0", "¿Qué elemento químico tiene el símbolo Au?", ["oro", "el oro"]],
    ["\ud83e\udde0", "¿En qué año pisó el ser humano la Luna por primera vez?", ["1969"]],
    ["\ud83e\udde0", "¿Cómo se llama el gran río colombiano que nace en el Macizo Colombiano y desemboca cerca de Barranquilla?", ["magdalena", "rio magdalena", "el magdalena", "el rio magdalena"]],
    ["\ud83e\udde0", "¿Quién pintó “La noche estrellada”?", ["van gogh", "vangogh", "vincent van gogh", "gogh"]],
    ["\ud83e\udde0", "¿Cuál es el hueso más largo del cuerpo humano?", ["femur", "el femur"]],
    ["\ud83e\udde0", "¿Cuántos lados tiene un dodecágono?", ["12", "doce"]],
    ["\ud83e\udde0", "Escribe en cifras el número romano MCMXC", ["1990"]],
    ["\ud83e\udde0", "¿Cuánto es 15 × 15?", ["225"]],
    ["\ud83e\udde0", "¿Cuál es el planeta más caliente del sistema solar?", ["venus"]],
    ["\ud83e\udde0", "¿Cuál es el país más pequeño del mundo?", ["vaticano", "ciudad del vaticano", "el vaticano"]],
    ["\ud83e\udde0", "¿En qué ciudad colombiana se celebra el Carnaval de Negros y Blancos?", ["pasto", "san juan de pasto"]],
    ["\ud83e\udde0", "¿En qué país nació la tradición del árbol de Navidad decorado?", ["alemania"]],
    ["\ud83e\udde0", "¿Cuántos renos tiene Santa en el poema clásico, sin contar a Rodolfo?", ["8", "ocho"]],
    ["\ud83e\udde0", "¿En qué país es tradición comer pollo frito de KFC en Navidad?", ["japon"]],
    ["\ud83e\udde0", "¿De qué país es originaria la flor de Pascua (poinsettia)?", ["mexico"]],
    ["\ud83e\udde0", "¿Cuántos huesos tiene aproximadamente un adulto?", ["206"]],
    ["\ud83e\udde0", "Si tienes 3 manzanas y te quitas 2, ¿cuántas manzanas tienes tú?", ["2", "dos"]],
    ["\ud83e\udde0", "¿Qué número escrito en letras tiene tantas letras como su valor? (del 1 al 9)", ["5", "cinco"]],
    ["\ud83e\udde0", "¿Cuál es el gas más abundante del aire que respiramos?", ["nitrogeno", "el nitrogeno"]],
    ["\ud83e\udde0", "¿Quién escribió “Cien años de soledad”?", ["gabriel garcia marquez", "garcia marquez", "gabo", "gabriel marquez"]],
    ["\ud83e\udde0", "¿Cuántos minutos tiene un día completo?", ["1440"]],
    ["\ud83e\udde0", "¿De qué color es en realidad la caja negra de un avión?", ["naranja", "anaranjado", "naranja fosforescente"]],
    ["\ud83e\udde0", "¿Cuál es la moneda de Japón?", ["yen", "el yen"]],
    ["\ud83e\udde0", "¿Qué ciudad colombiana es conocida como la Ciudad de la Eterna Primavera?", ["medellin"]],
    ["\ud83e\udde0", "¿Cuántos dedos hay en total en 5 manos?", ["25", "veinticinco"]],
    ["\ud83e\udde0", "Ordena las letras de ROMA para formar un sentimiento", ["amor", "el amor"]],
    ["\ud83e\udde0", "¿Qué número sigue? 1, 1, 2, 3, 5, 8, …", ["13", "trece"]],
    ["\ud83e\udde0", "¿Qué número sigue? 2, 6, 12, 20, 30, …", ["42", "cuarenta y dos"]],
    ["\ud83e\udde0", "¿Cuál es la capital de Canadá?", ["ottawa", "otawa"]],
    ["\ud83e\udde0", "¿Cuántos jugadores hay en la cancha en total en un partido de fútbol (los dos equipos)?", ["22", "veintidos"]],
    ["\ud83e\udde0", "¿Cuál es el número más alto en una ruleta europea?", ["36", "treinta y seis"]],
    ["\ud83e\udde0", "¿Cuál es el único país de Sudamérica con costas en el Pacífico y en el Caribe?", ["colombia"]],
    ["\ud83e\udde0", "¿Cuál es el océano que baña la costa de Nariño?", ["pacifico", "el pacifico", "oceano pacifico"]],
    ["\ud83e\udde0", "¿Cuántos colores tiene el arcoíris clásico?", ["7", "siete"]]
  ];
  // Todos actúan a la vez y luego votan por el mejor
  var PERFORM = [
    ["🐧", "Actúen como un pingüino que acaba de perder su regalo de Navidad"],
    ["🎅", "Imiten a Papá Noel atascado en la chimenea"],
    ["🦌", "Sean un reno borracho de galletas intentando despegar"],
    ["🎄", "Actúen como un árbol de Navidad al que le prenden las luces"],
    ["🎁", "Reaccionen como si abrieran el peor regalo del mundo… pero con una sonrisa falsa"],
    ["🕺", "Hagan el baile más ridículo de la fiesta de fin de año"],
    ["📺", "Sean un presentador de noticias anunciando que se acabó el pavo"],
    ["🤖", "Actúen como un robot de Navidad con la batería baja"],
    ["🍗", "Imiten a alguien que llega tarde a la cena y todo se acabó"],
    ["⛄", "Sean un muñeco de nieve que siente el primer rayito de sol"],
    ["🎤", "Canten un villancico como si fuera una ópera dramática (¡sin letra, tarareando!)"],
    ["🧦", "Muestren la cara al descubrir calcetines de regalo, por décima vez"]
  ];
  var ANIMALES3 = [['🐸', 'Sapo'], ['🦁', 'León'], ['🐘', 'Elefante'], ['🐢', 'Tortuga'], ['🐙', 'Pulpo'], ['🦒', 'Jirafa'], ['🐷', 'Cerdito'], ['🐔', 'Gallina'], ['🐬', 'Delfín'], ['🦉', 'Búho'], ['🐰', 'Conejo'], ['🐨', 'Koala'], ['🦋', 'Mariposa'], ['🐝', 'Abeja'], ['🐞', 'Mariquita'], ['🦆', 'Pato'], ['🐴', 'Caballo'], ['🐮', 'Vaca'], ['🐶', 'Perro'], ['🐱', 'Gato'], ['🦀', 'Cangrejo'], ['🐳', 'Ballena'], ['🦈', 'Tiburón'], ['🐓', 'Gallo'], ['🦜', 'Loro'], ['🐍', 'Serpiente'], ['🦔', 'Erizo'], ['🦘', 'Canguro'], ['🐑', 'Oveja'], ['🦩', 'Flamenco'], ['🐊', 'Cocodrilo'], ['🐺', 'Lobo']];
  var ANIMALES = [['🐧', 'Pingüino'], ['🦊', 'Zorro'], ['🐼', 'Panda'], ['🐯', 'Tigre'], ['🐸', 'Rana'], ['🐵', 'Mono'], ['🦄', 'Unicornio'], ['🐻', 'Oso']];
  // Piensa igual: ¡gana puntos quien escribe lo mismo que los demás!
  var IGUAL = [
    ['🍽️', 'Algo que se come en Navidad'], ['🎁', 'Un regalo que todos quieren'], ['🎄', 'Algo que cuelga del árbol'], ['🐾', 'Un animal que sale en Navidad'],
    ['🔴', 'Algo de color rojo'], ['❄️', 'Algo muy frío'], ['🎶', 'Una palabra que va en un villancico'], ['🏠', 'Algo que hay en una casa en diciembre'],
    ['🥤', 'Una bebida de fiesta'], ['🎉', 'Algo que no puede faltar en una fiesta'], ['✈️', 'Un lugar para ir de vacaciones'], ['🍰', 'Un postre delicioso']
  ];
  // Adivina la cifra: gana quien más se acerque
  var ESTIMA = [
    ['¿Cuántos metros de altura tiene el Everest?', 8849], ['¿En qué año se fundó Bogotá?', 1538], ['¿Cuántos países reconoce la ONU como miembros?', 193],
    ['¿Cuántos segundos tiene un día?', 86400], ['¿Cuántas teclas tiene un piano estándar?', 88], ['¿En qué año se inauguró la Torre Eiffel?', 1889],
    ['¿A cuántos miles de kilómetros está la Luna de la Tierra? (aprox.)', 384], ['¿Cuántos kilómetros mide en total la Muralla China?', 21196],
    ['¿Cuántos latidos por minuto tiene en reposo un adulto promedio?', 70], ['¿Cuántas toneladas pesa un elefante africano macho adulto? (aprox.)', 6],
    ['¿Cuántos huesos tiene un bebé al nacer? (aprox.)', 300], ['¿Cuántos millones de habitantes tiene Colombia? (aprox.)', 52],
    ['¿Cuántas estrellas tiene la bandera de Estados Unidos?', 50], ['¿Cuántos minutos dura un partido de fútbol sin descuento?', 90]
  ];
  // Escribe veloz: copiar la frase exacta lo más rápido posible
  var VELOZ = ['Feliz Navidad y próspero año nuevo', 'Los renos vuelan sobre la ciudad dormida', 'Tres tristes tigres tragaban trigo', 'Pablito clavó un clavito en la calva', 'Compré poca capa parda', 'El pavo asado huele delicioso', 'Santa llega con la luna llena', 'Paco Peco chico rico', 'El perro de San Roque no tiene rabo', 'Nieve blanca sobre el árbol'];
  // El intruso: todos ven lo mismo menos uno
  var INTRUSO = [['🐶', '🐺'], ['🐱', '🐯'], ['🐻', '🐼'], ['🎅', '🤶'], ['🎄', '🌲'], ['🦌', '🐴'], ['🐧', '🦆'], ['🦊', '🐶'], ['⭐', '🌟'], ['🎁', '📦'], ['⛄', '🧊'], ['🍪', '🍩']];
  // Frase en pedazos: cada jugador ve una palabra; entre todos arman la frase
  var FRASES = ['Santa guarda los regalos bajo el árbol', 'Los renos vuelan sobre la ciudad dormida', 'En Nochebuena toda la familia cena junta', 'El Grinch quiso robar la Navidad entera', 'Las velitas iluminan la noche de diciembre', 'Un muñeco de nieve sonríe frente a la chimenea', 'Los elfos trabajan todo el año en el taller', 'La estrella brilla en lo alto del árbol', 'El pesebre espera al niño en la noche', 'Mañana abrimos los regalos con mucha alegría'];
  // Memoria: emojis navideños para repetir en orden
  var MEMO = ['🎁', '🎄', '⭐', '🔔', '🦌', '⛄', '🍪', '🕯️'];
  // Preguntas rápidas y fáciles (Navidad y cultura general)
  var QUICK = [
    ["¿De qué color es la nariz de Rodolfo?", ["rojo", "roja"]],
    ["¿Qué lleva Santa en la espalda para los regalos?", ["saco", "costal", "bolsa", "un saco", "el saco"]],
    ["¿Cuántos días tiene diciembre?", ["31", "treinta y uno"]],
    ["¿Cuántas patas tiene un perro?", ["4", "cuatro"]],
    ["¿Cuánto es 10 + 5?", ["15", "quince"]],
    ["¿Cuánto es 7 × 6?", ["42", "cuarenta y dos"]],
    ["¿Cuánto es 9 + 8?", ["17", "diecisiete"]],
    ["¿En qué planeta vivimos?", ["tierra", "la tierra"]],
    ["¿De qué color es el cielo en un día despejado?", ["azul"]],
    ["¿Qué animal dice “miau”?", ["gato", "el gato"]],
    ["¿Cuántos dedos tiene una mano?", ["5", "cinco"]],
    ["¿Qué día va después del lunes?", ["martes", "el martes"]],
    ["¿Qué mes va después de noviembre?", ["diciembre"]],
    ["¿Qué trae Papá Noel en Navidad?", ["regalos", "los regalos", "juguetes"]],
    ["¿Qué fruta es amarilla y alargada?", ["banano", "banana", "platano", "el banano", "la banana"]],
    ["¿Cuántas ruedas tiene una bicicleta?", ["2", "dos"]],
    ["¿Cuál es la capital de Colombia?", ["bogota"]],
    ["¿Qué animal es el rey de la selva?", ["leon", "el leon"]],
    ["¿En qué mes es Navidad?", ["diciembre"]],
    ["¿Cuántos meses tiene el año?", ["12", "doce"]],
    ["¿Qué bebida nos da la vaca?", ["leche", "la leche"]],
    ["¿De qué está hecho un muñeco de nieve?", ["nieve", "de nieve"]],
    ["¿Qué planeta es conocido como el planeta rojo?", ["marte"]],
    ["¿Cuántos lados tiene un triángulo?", ["3", "tres"]],
    ["Completa: “Jingle …”", ["bells"]],
    ["¿Qué usamos en el cuello para abrigarnos del frío?", ["bufanda", "la bufanda"]],
    ["¿De qué color es el Grinch?", ["verde"]],
    ["¿Cuántas estaciones tiene el año?", ["4", "cuatro"]],
    ["¿Qué animal hace “muuu”?", ["vaca", "la vaca"]],
    ["¿De qué color es la nieve?", ["blanco", "blanca"]],
    ["¿Quién vive en el Polo Norte y reparte regalos?", ["papa noel", "santa", "santa claus", "santa clos", "papa noel"]],
    ["¿Qué se enciende el 7 de diciembre en Colombia?", ["velitas", "velas", "las velitas"]],
    ["¿Cómo se llama la noche del 24 de diciembre?", ["nochebuena", "noche buena"]],
    ["¿Cuántos Reyes Magos hay?", ["3", "tres"]],
    ["¿Qué sale del cielo en invierno y es blanco y frío?", ["nieve", "la nieve"]],
    ["¿Cuántas horas tiene un día?", ["24", "veinticuatro"]],
    ["¿Cuánto es 100 − 1?", ["99", "noventa y nueve"]],
    ["¿Qué animal tiene trompa muy larga?", ["elefante", "el elefante"]],
    ["¿De qué color es una zanahoria?", ["naranja", "anaranjado"]]
  ];
  // Atención: ¿de qué color es? (imagen) y colores engañosos (Stroop)
  var COLORES = ['rojo', 'naranja', 'amarillo', 'verde', 'azul', 'morado', 'rosa', 'gris', 'blanco'];
  var COLORQ = [
    ["🎅", "el gorro de Papá Noel", "rojo"],
    ["🎄", "las hojas del árbol", "verde"],
    ["🍅", "el tomate", "rojo"],
    ["🍌", "la banana", "amarillo"],
    ["🫐", "los arándanos", "azul"],
    ["🍊", "la naranja", "naranja"],
    ["🍆", "la berenjena", "morado"],
    ["🥕", "la zanahoria", "naranja"],
    ["🥦", "el brócoli", "verde"],
    ["⛄", "la nariz del muñeco de nieve", "naranja"],
    ["🐘", "el elefante", "gris"],
    ["🍓", "la fresa", "rojo"],
    ["🍋", "el limón", "amarillo"],
    ["⭐", "la estrella", "amarillo"],
    ["🍇", "las uvas", "morado"],
    ["🐸", "la rana", "verde"]
  ];
  var CONTAR = ['🎁', '⭐', '🔔', '🎄', '🍪', '⛄', '🦌', '🧦'];
  var QUICKC = [
    ["¿De qué color es la nariz de Rodolfo?", "Roja", ["Azul", "Verde", "Negra"]],
    ["¿Qué lleva Santa para guardar los regalos?", "Un saco", ["Una maleta", "Un balde", "Un paraguas"]],
    ["¿Cuántos días tiene diciembre?", "31", ["30", "28", "29"]],
    ["¿Qué animal dice “miau”?", "El gato", ["El perro", "La vaca", "El pato"]],
    ["¿Cuánto es 10 + 5?", "15", ["14", "16", "25"]],
    ["¿Cuánto es 7 × 6?", "42", ["36", "48", "40"]],
    ["¿Cuál es la capital de Colombia?", "Bogotá", ["Medellín", "Cali", "Pasto"]],
    ["¿Qué planeta se conoce como el planeta rojo?", "Marte", ["Venus", "Júpiter", "Saturno"]],
    ["¿Cuántos lados tiene un triángulo?", "3", ["4", "5", "2"]],
    ["¿De qué color es el Grinch?", "Verde", ["Rojo", "Azul", "Amarillo"]],
    ["¿Qué se enciende el 7 de diciembre en Colombia?", "Las velitas", ["Las linternas", "Los cohetes", "Las fogatas"]],
    ["¿Cómo se llama la noche del 24 de diciembre?", "Nochebuena", ["Nochevieja", "Noche de brujas", "Noche de reyes"]],
    ["¿Cuántos Reyes Magos hay?", "3", ["2", "4", "5"]],
    ["¿Qué animal tiene una trompa larga?", "El elefante", ["La jirafa", "El león", "El oso"]],
    ["¿De qué está hecho un muñeco de nieve?", "Nieve", ["Arena", "Madera", "Papel"]],
    ["¿Qué se pone en la punta del árbol de Navidad?", "Una estrella", ["Un zapato", "Una taza", "Un sombrero"]],
    ["¿Cuántas estaciones tiene el año?", "4", ["2", "3", "6"]],
    ["¿Qué animal es el rey de la selva?", "El león", ["El tigre", "El mono", "El oso"]],
    ["¿En qué mes es Navidad?", "Diciembre", ["Noviembre", "Enero", "Octubre"]],
    ["¿Qué usamos en el cuello para abrigarnos del frío?", "Una bufanda", ["Un cinturón", "Un zapato", "Una pulsera"]],
    ["¿Cuál de estos animales NO vive en el Polo Norte?", "El pingüino", ["El oso polar", "El zorro ártico", "El reno"]],
    ["¿Quién conduce el trineo en Navidad?", "Papá Noel", ["El Grinch", "Un pirata", "Un robot"]],
    ["¿Qué cae del cielo en lugares muy fríos?", "Nieve", ["Arena", "Confeti", "Plumas"]],
    ["¿Cuántas horas tiene un día?", "24", ["12", "20", "36"]],
    ["¿Qué se abre la mañana de Navidad?", "Los regalos", ["Los paraguas", "Las ollas", "Las maletas"]],
    ["¿Qué animal hace “muuu”?", "La vaca", ["El gato", "El pato", "El burro"]],
    ["¿Cuánto es 100 − 1?", "99", ["98", "101", "90"]],
    ["¿Qué postre colombiano se come en Navidad con buñuelos?", "Natilla", ["Helado", "Sopa", "Ensalada"]],
    ["¿Qué planeta está más cerca del Sol?", "Mercurio", ["Venus", "Marte", "La Tierra"]],
    ["¿Dónde vive Papá Noel según la tradición?", "En el Polo Norte", ["En el desierto", "En la selva", "En el mar"]],
    ["¿Cuántas patas tiene una araña?", "8", ["6", "4", "10"]]
  ];
  var COMPLETA = [
    ["Feliz ___ y próspero año nuevo", "Navidad", ["Cumpleaños", "Semana", "Mañana"]],
    ["Santa viaja en su trineo con sus ___", "renos", ["pingüinos", "gatos", "loros"]],
    ["El Grinch quiso robarse la ___", "Navidad", ["escuela", "luna", "pizza"]],
    ["Rodolfo el reno tiene la nariz ___", "roja", ["azul", "verde", "negra"]],
    ["En Nochebuena toda la ___ se reúne a cenar", "familia", ["ciudad", "escuela", "calle"]],
    ["Los niños dejan galletas y leche para ___", "Papá Noel", ["el Grinch", "el lobo", "el cartero"]],
    ["Se adorna el árbol con luces y ___", "bolas", ["piedras", "ollas", "tenedores"]],
    ["El 24 de diciembre es la ___", "Nochebuena", ["Nochevieja", "Noche de brujas", "Noche de reyes"]],
    ["El muñeco de ___ tiene nariz de zanahoria", "nieve", ["arena", "madera", "lana"]],
    ["Los Reyes Magos siguieron una ___", "estrella", ["mariposa", "nube", "moto"]],
    ["Después de la Navidad viene el ___", "Año Nuevo", ["Halloween", "Pascua", "Verano"]],
    ["Santa entra a las casas por la ___", "chimenea", ["nevera", "lámpara", "piscina"]],
    ["En Año Nuevo se comen doce ___ con deseos", "uvas", ["papas", "limones", "huevos"]],
    ["La Navidad se celebra el 25 de ___", "diciembre", ["noviembre", "enero", "octubre"]],
    ["El pesebre representa el nacimiento de ___", "Jesús", ["Santa", "el Grinch", "Rodolfo"]],
    ["En la corona de Adviento se prenden ___ velas", "cuatro", ["diez", "veinte", "mil"]],
    ["Los elfos trabajan en el taller de ___", "Santa", ["el panadero", "el dentista", "la escuela"]],
    ["El pavo se hornea en el ___", "horno", ["lavadora", "refrigerador", "ropero"]],
    ["Jingle bells, jingle ___", "bells", ["balls", "bills", "boots"]],
    ["Ho, ho, ___", "ho", ["he", "hi", "hu"]]
  ];
  var VF = [
    ["Papá Noel vive en el Polo Norte según la tradición", 1],
    ["Los renos de Santa vuelan en el cuento", 1],
    ["Diciembre tiene 30 días", 0],
    ["El Grinch es de color rojo", 0],
    ["El sol sale por el este", 1],
    ["Un triángulo tiene cuatro lados", 0],
    ["Los pingüinos viven en el Polo Norte", 0],
    ["La nieve es fría", 1],
    ["Bogotá es la capital de Colombia", 1],
    ["El 7 de diciembre se prenden las velitas en Colombia", 1],
    ["Los Reyes Magos son cinco", 0],
    ["Un año tiene 12 meses", 1],
    ["Rodolfo tiene la nariz azul", 0],
    ["El árbol de Navidad suele ser un pino o un abeto", 1],
    ["Los elefantes pueden volar", 0],
    ["El 25 de diciembre es Navidad", 1],
    ["El muñeco de nieve se derrite con el calor", 1],
    ["La Luna es una estrella", 0],
    ["Los murciélagos son aves", 0],
    ["El agua hierve a 100 °C al nivel del mar", 1],
    ["Júpiter es el planeta más grande del sistema solar", 1],
    ["Una araña tiene seis patas", 0],
    ["En varios países se comen uvas en Año Nuevo", 1],
    ["Santa Claus usa un traje verde", 0]
  ];
  var CLUES = [["Pingüino", ["Es un ave", "No puede volar", "Vive en lugares muy helados", "Nada muy bien", "Es blanco y negro"], ["Foca", "Gaviota", "Oso polar"]], ["Papá Noel", ["Viene en diciembre", "Tiene barba blanca", "Se ríe diciendo «jo, jo, jo»", "Viaja en un trineo", "Reparte regalos"], ["El Grinch", "Rodolfo", "Un elfo"]], ["Elefante", ["Es enorme", "Es gris", "Tiene una trompa larga", "Tiene colmillos de marfil", "Dicen que nunca olvida"], ["Rinoceronte", "Hipopótamo", "Jirafa"]], ["Árbol de Navidad", ["Es verde", "Se adorna con luces", "Está en la sala en diciembre", "Tiene una estrella arriba", "Debajo se dejan los regalos"], ["Palmera", "Cactus", "Rosal"]], ["La Luna", ["Sale de noche", "Cambia de forma", "Da vueltas alrededor de la Tierra", "Se ve a simple vista", "Los astronautas caminaron en ella"], ["El Sol", "Marte", "Una estrella fugaz"]], ["Bicicleta", ["Tiene dos ruedas", "No usa gasolina", "Se mueve con pedales", "Tiene manubrio", "Se usa con casco"], ["Moto", "Patineta", "Triciclo"]], ["Pizza", ["Es redonda", "Se come caliente", "Tiene queso", "Viene de Italia", "Se corta en triángulos"], ["Empanada", "Arepa", "Hamburguesa"]], ["Jirafa", ["Vive en la sabana", "Tiene manchas", "Tiene un cuello larguísimo", "Come hojas de árboles altos", "Es el animal más alto"], ["Camello", "Cebra", "Venado"]], ["Reno", ["Tiene cuernos ramificados", "Vive en lugares fríos", "Tira de un trineo en los cuentos", "Hay uno famoso con la nariz roja", "Es un tipo de ciervo"], ["Burro", "Vaca", "Cabra"]], ["Pan", ["Se hornea", "Se come en el desayuno", "Se hace con harina", "Huele delicioso al salir del horno", "Se corta en rebanadas"], ["Arroz", "Galleta", "Torta"]], ["Reloj", ["Tiene números", "Tiene manecillas", "Hace tic tac", "Se lleva en la muñeca o se cuelga", "Dice la hora"], ["Brújula", "Calendario", "Termómetro"]], ["Regalo", ["Viene envuelto", "Tiene un lazo", "Se abre con emoción", "Se da en cumpleaños y Navidad", "Tiene una sorpresa adentro"], ["Maleta", "Libro", "Cartera"]], ["Colombia", ["Es un país", "Su capital es Bogotá", "Es famoso por su café", "Está en Sudamérica", "Su bandera es amarilla, azul y roja"], ["Brasil", "Chile", "México"]], ["Fresa", ["Es una fruta", "Es roja", "Tiene semillitas por fuera", "Es dulce", "Se usa en mermelada y helados"], ["Manzana", "Tomate", "Cereza"]]];
  var MATES = [[["Sal", "🧂"], ["Pimienta", "🌶️"]], [["Santa", "🎅"], ["Señora Claus", "🤶"]], [["Sol", "☀️"], ["Luna", "🌙"]], [["Arroz", "🍚"], ["Frijoles", "🫘"]], [["Gato", "🐱"], ["Ratón", "🐭"]], [["Pan", "🍞"], ["Mantequilla", "🧈"]], [["Zapato", "👟"], ["Calcetín", "🧦"]], [["Día", "🌞"], ["Noche", "🌃"]], [["Llave", "🔑"], ["Candado", "🔒"]], [["Martillo", "🔨"], ["Clavo", "📌"]], [["Reno", "🦌"], ["Trineo", "🛷"]], [["Café", "☕"], ["Leche", "🥛"]], [["Papel", "📄"], ["Lápiz", "✏️"]], [["Mano", "🖐️"], ["Guante", "🧤"]], [["Perro", "🐶"], ["Hueso", "🦴"]], [["Abeja", "🐝"], ["Miel", "🍯"]], [["Árbol", "🎄"], ["Estrella", "⭐"]], [["Paraguas", "☂️"], ["Lluvia", "🌧️"]], [["Pelota", "⚽"], ["Arco", "🥅"]], [["Aguja", "🪡"], ["Hilo", "🧵"]]];
  var EQUIPOS = [['🔴', 'Rojo'], ['🔵', 'Azul'], ['🟢', 'Verde'], ['🟡', 'Amarillo'], ['🟣', 'Morado'], ['🟠', 'Naranja'], ['🟤', 'Café'], ['⚪', 'Blanco']];
  var SOCIAL = ['pair', 'chain', 'high', 'odd', 'scan', 'mate', 'team', 'next', 'clue', 'code', 'sync', 'vote', 'perform'];
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* Construye el plan de la partida (incluye respuestas: solo lo lee el anfitrión). */
  function buildPlan(total, playerIds) {
    var n = playerIds.length, types = [];
    var all = ['duel', 'react', 'perform', 'tap', 'show', 'vote', 'pair', 'odd', 'memo', 'quick', 'complete', 'vf', 'color', 'count', 'chain', 'high', 'scan', 'mate', 'team', 'next', 'clue', 'code', 'sync'];
    var pool = all.filter(function (t) { return (t === 'find' || t === 'pair') ? n >= 4 : (t === 'odd') ? n >= 3 : (t === 'vote' || t === 'perform' || t === 'high') ? n >= 3 : t === 'chain' ? n >= 2 && n <= 32 : t === 'scan' ? n >= 2 && n <= 40 : (t === 'mate' || t === 'next' || t === 'clue' || t === 'sync') ? n >= 3 : (t === 'team' || t === 'code') ? n >= 4 : t === 'show' ? n >= 2 : true; });
    var bag = [], prev = null, easy = ['quick', 'vf', 'color', 'vote', 'complete'];
    while (types.length < total) {
      if (!bag.length) { var so = shuffle(pool.filter(function (t) { return SOCIAL.indexOf(t) >= 0; })), ot = shuffle(pool.filter(function (t) { return SOCIAL.indexOf(t) < 0; }));
        bag = []; while (so.length || ot.length) { if (ot.length) bag.push(ot.shift()); if (so.length) bag.push(so.shift()); } if (bag[0] === prev && bag.length > 1) { var tmp = bag[0]; bag[0] = bag[bag.length - 1]; bag[bag.length - 1] = tmp; } if (!types.length) { var k0 = bag.findIndex(function (t) { return easy.indexOf(t) >= 0; }); if (k0 > 0) { var t0 = bag[0]; bag[0] = bag[k0]; bag[k0] = t0; } } }
      prev = bag.shift(); types.push(prev);
    }
    var qc = shuffle(QUICKC), cp = shuffle(COMPLETA), vf = shuffle(VF), qk = shuffle(QUICK), cl = shuffle(COLORQ), es = shuffle(ESTIMA), ve = shuffle(VELOZ), ty = shuffle(ESCRIBE), mi = shuffle(MIMICA), vo = shuffle(VOTO), re = shuffle(RETOS), ig = shuffle(IGUAL), pf = shuffle(PERFORM), who = shuffle(playerIds);
    var c6 = 0, v6 = 0, q5 = 0, c5 = 0, a2 = 0, m3 = 0, e2 = 0, e3 = 0, a = 0, b = 0, c = 0, d = 0, e = 0, pi = 0, plan = [];
    types.forEach(function (t, idx) {
      var item;
      if (t === 'type') { var q = (a % 2 === 0) ? qk[a++ % qk.length] : ty[a++ % ty.length]; item = { type: 'type', e: ['🧠', '🤔', '💡', '🎯', '🧩'][idx % 5], q: q.length === 3 ? q[1] : q[0], a: q.length === 3 ? q[2] : q[1] }; }
      else if (t === 'quick' || t === 'complete') {
        var src = t === 'quick' ? qc : cp, qi = src[(t === 'quick' ? q5++ : c6++) % src.length], ops = shuffle([qi[1]].concat(qi[2]));
        item = { type: t, e: t === 'quick' ? '⚡' : '✏️', q: qi[0], opts: ops, a: ops.indexOf(qi[1]) };
      }
      else if (t === 'vf') { var vi = vf[v6++ % vf.length]; item = { type: 'vf', e: '❓', q: vi[0], opts: ['Verdadero', 'Falso'], a: vi[1] ? 0 : 1 }; }
      else if (t === 'color') {
        if (c5 % 3 === 2) { var wc = shuffle(COLORES.filter(function (c) { return c !== 'blanco'; })); item = { type: 'color', e: '🎨', q: '¿De qué COLOR está escrita la palabra? (no leas, ¡mira el color!)', word: wc[0].toUpperCase(), wc: wc[1], opts: COLORES.slice(), a: COLORES.indexOf(wc[1]) }; }
        else {
          var cq = cl[c5 % cl.length], fk = shuffle(COLORES.filter(function (c) { return c !== cq[2] && c !== 'blanco'; }))[0], nm = cq[1].replace(/^(el|la|los|las) /, '');
          item = { type: 'color', e: cq[0], q: '¿De qué color es ' + cq[1] + '? ¡Ojo: la palabra te engaña, mira la imagen!', word: nm.toUpperCase(), wc: fk, opts: COLORES.slice(), a: COLORES.indexOf(cq[2]) };
        }
        c5++;
      }
      else if (t === 'count') {
        var tg = shuffle(CONTAR), T = tg[0], cnt = 3 + Math.floor(Math.random() * 7), cells = [], tot = 24, o = [cnt];
        for (var y = 0; y < tot; y++) cells.push(y < cnt ? T : tg[1 + Math.floor(Math.random() * 5)]);
        [cnt - 2, cnt - 1, cnt + 1, cnt + 2].forEach(function (x) { if (x > 0 && o.length < 4 && Math.random() < .9) o.push(x); });
        while (o.length < 4) o.push(cnt + o.length + 1);
        var co = shuffle(o).map(String);
        item = { type: 'count', e: T, q: '¿Cuántos ' + T + ' hay?', grid: shuffle(cells), target: T, opts: co, a: co.indexOf(String(cnt)) };
      }
      else if (t === 'odd') { var op = shuffle(INTRUSO)[0], ids3 = shuffle(playerIds); item = { type: 'odd', e: '🕵️', q: '¡Encuentra al intruso!', common: op[0], odd: op[1], intruso: ids3[0] }; }
      else if (t === 'frase') {
        var fr = shuffle(FRASES)[a2++ % FRASES.length], ws = fr.split(' '), who2 = shuffle(playerIds), asg = {};
        ws.forEach(function (w, ix) { var id = who2[ix % who2.length]; (asg[id] = asg[id] || []).push([ix, w]); });
        item = { type: 'frase', e: '🧩', q: '¡Armen la frase!', phrase: fr, asg: asg, words: ws.length };
      }
      else if (t === 'memo') { var sq = [], ln = 4 + (m3++ % 3); for (var u = 0; u < ln; u++) sq.push(MEMO[Math.floor(Math.random() * 6)]); item = { type: 'memo', e: '🧠', q: '¡Memoriza el orden!', seq: sq, set: MEMO.slice(0, 6) }; }
      else if (t === 'pair') {
        var ids2 = shuffle(playerIds), nums2 = shuffle(Array.from({ length: 60 }, function (_, i) { return i + 1; })), prs = [];
        for (var z = 0; z < ids2.length; z += 2) {
          var an2 = shuffle(ANIMALES);
          if (ids2[z + 1]) prs.push({ a: ids2[z], b: ids2[z + 1], n: nums2.pop(), ea: an2[0][0], na: an2[0][1], eb: an2[1][0], nb: an2[1][1] });
          else prs.push({ a: ids2[z], b: null });
        }
        item = { type: 'pair', e: '🤝', q: '¡Encuentra a tu pareja!', pairs: prs };
      }
      else if (t === 'chain') {
        var cid = shuffle(playerIds), can = shuffle(ANIMALES3), cnm = shuffle(Array.from({ length: 90 }, function (_, i) { return i + 10; })), ring = cid.map(function (id, i) { return { id: id, e: can[i][0], an: can[i][1], n: cnm[i] }; });
        ring.forEach(function (p, k) {
          var ok = ring[(k - 1 + ring.length) % ring.length].n, dec = shuffle(ring.filter(function (x) { return x.n !== ok; }).map(function (x) { return x.n; })).slice(0, 3), z = 10;
          while (dec.length < 3) { z += 7; if (z !== ok && dec.indexOf(z) < 0) dec.push(z); }
          p.opts = shuffle([ok].concat(dec)); p.ci = p.opts.indexOf(ok);
        });
        item = { type: 'chain', e: '🔗', q: '¡Busca tu animal en las pantallas de los demás!', ring: ring };
      }
      else if (t === 'high') {
        var hv = shuffle(Array.from({ length: 99 }, function (_, i) { return i + 1; })), vals = {}, best = null;
        playerIds.forEach(function (id, i) { vals[id] = hv[i]; if (best === null || vals[id] > vals[best]) best = id; });
        item = { type: 'high', e: '🔝', q: '¿Quién tiene el número MÁS ALTO? Pregúntense sin enseñar la pantalla.', vals: vals, best: best };
      }
      else if (t === 'scan' || t === 'mate') {
        var sid = shuffle(playerIds), san = shuffle(ANIMALES3), smt = shuffle(MATES), gr = [];
        for (var si = 0; si < sid.length; si += 2) { var gi = gr.length; gr.push(t === 'scan' ? { ids: sid.slice(si, si + 2), e: san[gi % san.length][0], an: san[gi % san.length][1] } : { ids: sid.slice(si, si + 2), cards: smt[gi % smt.length] }); }
        if (gr.length > 1 && gr[gr.length - 1].ids.length === 1) { var lone = gr.pop(); gr[gr.length - 1].ids.push(lone.ids[0]); }
        item = t === 'scan' ? { type: 'scan', e: '📷', q: '¡Escanea a tu pareja con la cámara!', groups: gr } : { type: 'mate', e: '💞', q: '¡Encuentra a tu complemento!', groups: gr };
      }
      else if (t === 'team') {
        var tk = Math.min(8, Math.floor(n / 2)), tc = shuffle(EQUIPOS).slice(0, tk), tid = shuffle(playerIds), tg = tc.map(function (c) { return { e: c[0], name: c[1], ids: [] }; });
        tid.forEach(function (id, i) { tg[i % tk].ids.push(id); });
        item = { type: 'team', e: '🎽', q: '¡Encuentren a su equipo por color!', groups: tg };
      }
      else if (t === 'next') {
        var nv = shuffle(Array.from({ length: 99 }, function (_, i) { return i + 1; })), nvals = {}, ntop = null;
        playerIds.forEach(function (id, i) { nvals[id] = nv[i]; if (ntop === null || nvals[id] > nvals[ntop]) ntop = id; });
        item = { type: 'next', e: '📶', q: '¡Fórmense en fila! Toca a quien tiene el número que sigue al tuyo', vals: nvals, top: ntop };
      }
      else if (t === 'clue') {
        var cz = CLUES[(pi++ + idx) % CLUES.length], cids = shuffle(playerIds), cclues = shuffle(cz[1]), cassign = {}, copts = shuffle([cz[0]].concat(cz[2]));
        cids.forEach(function (id, i) { cassign[id] = cclues[i % cclues.length]; });
        item = { type: 'clue', e: '🧩', q: '¿Qué soy? Cada uno tiene una pista distinta: ¡cuéntensela!', opts: copts, a: copts.indexOf(cz[0]), assign: cassign };
      }
      else if (t === 'code') {
        var dg = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4), cd = dg.join('-'), vs = [cd];
        while (vs.length < 4) { var v2 = dg.slice(), x1 = Math.floor(Math.random() * 4), x2 = (x1 + 1 + Math.floor(Math.random() * 3)) % 4; var tt = v2[x1]; v2[x1] = v2[x2]; v2[x2] = tt; if (Math.random() < .4) v2[x1] = 1 + Math.floor(Math.random() * 9); var vstr = v2.join('-'); if (vs.indexOf(vstr) < 0) vs.push(vstr); }
        var dopts = shuffle(vs), dids = shuffle(playerIds), dassign = {};
        dids.forEach(function (id, i) { dassign[id] = [i % 4 + 1, dg[i % 4]]; });
        item = { type: 'code', e: '🔐', q: 'Armen el código de 4 cifras: cada uno conoce una parte', opts: dopts, a: dopts.indexOf(cd), assign: dassign };
      }
      else if (t === 'sync') { item = { type: 'sync', e: '🤝', q: '¡Sincronícense! Cuenten 3, 2, 1 en voz alta y toquen todos a la vez' }; }
      else if (t === 'estima') { var q2 = es[e2++ % es.length]; item = { type: 'estima', e: '📏', q: q2[0], a: q2[1] }; }
      else if (t === 'speed') { var v2 = ve[e3++ % ve.length]; item = { type: 'speed', e: '⌨️', q: v2, a: [v2] }; }
      else if (t === 'perform') { var pp = pf[b++ % pf.length]; item = { type: 'perform', e: pp[0], q: pp[1] }; }
      else if (t === 'mimica') { var w = mi[b++ % mi.length]; item = { type: 'mimica', e: w[0], w: w[1], performer: who[pi++ % who.length] }; }
      else if (t === 'vote') { var v = vo[c++ % vo.length]; item = { type: 'vote', e: v[0], q: v[1] }; }
      else if (t === 'tap') item = { type: 'tap', e: '🎁', q: '¡Toca el regalo lo más rápido que puedas!' };
      else if (t === 'react') item = { type: 'react', e: '🚦', q: '¡Toca cuando la luz se ponga VERDE! Si te adelantas, pierdes.' };
      else if (t === 'show') { var r = re[d++ % re.length]; item = { type: 'show', e: r[0], q: r[1], performer: who[pi++ % who.length] }; }
      else if (t === 'find') {
        var an = shuffle(ANIMALES), k2 = Math.max(2, Math.min(5, Math.floor(n / 2))), nums = shuffle(Array.from({ length: 60 }, function (_, i) { return i + 1; })), teams = [], sp = shuffle(playerIds);
        for (var x = 0; x < k2; x++) teams.push({ e: an[x][0], name: an[x][1], m: [] });
        sp.forEach(function (id, ix) { teams[ix % k2].m.push([id, nums.pop()]); });
        item = { type: 'find', e: '🔎', q: '¡Encuentren a su manada!', teams: teams };
      } else if (t === 'duel') {
        var ids = shuffle(playerIds), pairs = [];
        for (var k = 0; k < ids.length; k += 2) pairs.push([ids[k], ids[k + 1] || 'bot']);
        item = { type: 'duel', e: '⚔️', q: '¡Duelo! Toca más rápido que tu rival', pairs: pairs, botRate: Math.round((4 + Math.random() * 2.4) * 10) / 10 };
      } else { var m = ig[e++ % ig.length]; item = { type: 'match', e: m[0], q: m[1] }; }
      if (idx === total - 1) item.mult = 2;
      plan.push(item);
    });
    return plan;
  }
  return { COLORES: COLORES, FRASES: FRASES, PERFORM: PERFORM, ESCRIBE: ESCRIBE, MIMICA: MIMICA, VOTO: VOTO, RETOS: RETOS, IGUAL: IGUAL, buildPlan: buildPlan };
})();
