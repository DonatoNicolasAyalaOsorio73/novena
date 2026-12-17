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
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* Construye el plan de la partida (incluye respuestas: solo lo lee el anfitrión). */
  function buildPlan(total, playerIds) {
    var n = playerIds.length, pattern = ['trivia', 'tap', 'mimica', 'crowd', 'react', 'trivia', 'show', 'vote'], types = [];
    for (var i = 0; i < total; i++) {
      var t = pattern[i % pattern.length];
      if (t === 'mimica' && n < 2) t = 'trivia';
      if (t === 'show' && n < 2) t = 'crowd';
      if (t === 'vote' && n < 3) t = 'crowd';
      types.push(t);
    }
    var tr = shuffle(TRIVIA), mi = shuffle(MIMICA), vo = shuffle(VOTO), re = shuffle(RETOS), me = shuffle(MENTE), who = shuffle(playerIds);
    var ti = 0, mj = 0, vk = 0, rk = 0, mk = 0, pi = 0, plan = [];
    types.forEach(function (t, idx) {
      var item;
      if (t === 'trivia') {
        var q = tr[ti++ % tr.length], opts = shuffle([q[2]].concat(q[3]));
        item = { type: 'trivia', e: q[0], q: q[1], o: opts, c: opts.indexOf(q[2]) };
      } else if (t === 'mimica') {
        var w = mi[mj++ % mi.length], others = shuffle(MIMICA.filter(function (x) { return x[1] !== w[1]; })).slice(0, 3);
        var all = shuffle([w].concat(others)).map(function (x) { return x[0] + ' ' + x[1]; });
        item = { type: 'mimica', e: w[0], w: w[1], o: all, c: all.indexOf(w[0] + ' ' + w[1]), performer: who[pi++ % who.length] };
      } else if (t === 'vote') {
        var v = vo[vk++ % vo.length]; item = { type: 'vote', e: v[0], q: v[1] };
      } else if (t === 'tap') {
        item = { type: 'tap', e: '🎁', q: '¡Toca el regalo lo más rápido que puedas!' };
      } else if (t === 'react') {
        item = { type: 'react', e: '🚦', q: '¡Toca cuando la luz se ponga VERDE! Si te adelantas, pierdes.' };
      } else if (t === 'show') {
        var r = re[rk++ % re.length]; item = { type: 'show', e: r[0], q: r[1], performer: who[pi++ % who.length] };
      } else {
        var m = me[mk++ % me.length]; item = { type: 'crowd', e: m[0], q: m[1], o: m[2] };
      }
      if (idx === total - 1) item.mult = 2;
      plan.push(item);
    });
    return plan;
  }
  return { TRIVIA: TRIVIA, MIMICA: MIMICA, VOTO: VOTO, RETOS: RETOS, MENTE: MENTE, buildPlan: buildPlan };
})();
