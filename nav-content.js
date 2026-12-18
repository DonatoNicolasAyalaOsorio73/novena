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
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* Construye el plan de la partida (incluye respuestas: solo lo lee el anfitrión). */
  function buildPlan(total, playerIds) {
    var n = playerIds.length, types = [];
    var all = ['type', 'duel', 'find', 'match', 'react', 'perform', 'tap', 'show', 'vote', 'estima', 'speed', 'pair', 'odd', 'frase', 'memo'];
    var pool = all.filter(function (t) { return (t === 'find' || t === 'pair') ? n >= 4 : (t === 'odd') ? n >= 3 : (t === 'vote' || t === 'perform') ? n >= 3 : t === 'show' ? n >= 2 : true; });
    var bag = [], prev = null, easy = ['type', 'match', 'estima', 'speed', 'vote'];
    while (types.length < total) {
      if (!bag.length) { bag = shuffle(pool); if (bag[0] === prev && bag.length > 1) { var tmp = bag[0]; bag[0] = bag[bag.length - 1]; bag[bag.length - 1] = tmp; } if (!types.length) { var k0 = bag.findIndex(function (t) { return easy.indexOf(t) >= 0; }); if (k0 > 0) { var t0 = bag[0]; bag[0] = bag[k0]; bag[k0] = t0; } } }
      prev = bag.shift(); types.push(prev);
    }
    var es = shuffle(ESTIMA), ve = shuffle(VELOZ), ty = shuffle(ESCRIBE), mi = shuffle(MIMICA), vo = shuffle(VOTO), re = shuffle(RETOS), ig = shuffle(IGUAL), pf = shuffle(PERFORM), who = shuffle(playerIds);
    var a2 = 0, m3 = 0, e2 = 0, e3 = 0, a = 0, b = 0, c = 0, d = 0, e = 0, pi = 0, plan = [];
    types.forEach(function (t, idx) {
      var item;
      if (t === 'type') { var q = ty[a++ % ty.length]; item = { type: 'type', e: ['🧠', '🤔', '💡', '🎯', '🧩'][idx % 5], q: q[1], a: q[2] }; }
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
  return { FRASES: FRASES, PERFORM: PERFORM, ESCRIBE: ESCRIBE, MIMICA: MIMICA, VOTO: VOTO, RETOS: RETOS, IGUAL: IGUAL, buildPlan: buildPlan };
})();
