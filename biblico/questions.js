/* Reina-Valera 1909 · eBible.org · dominio público. */
const QUESTIONS = [
  {
    "id": 1,
    "prompt": "Si Cristo vive en nosotros, no deberíamos experimentar miedo ni tristeza.",
    "correct": 1,
    "why": "Jesús lloró y expresó tristeza. El dominio propio no significa dejar de sentir emociones: significa no permitir que gobiernen nuestras decisiones.",
    "example": "Si recibes una noticia difícil, puedes reconocer tu tristeza, pedir apoyo y confiar en Dios sin sentir culpa.",
    "scripture": [
      {
        "ref": "Juan 11:35",
        "verses": [
          {
            "n": 35,
            "text": "Y lloró Jesús."
          }
        ]
      },
      {
        "ref": "Mateo 26:38",
        "verses": [
          {
            "n": 38,
            "text": "Entonces Jesús les dice: Mi alma está muy triste hasta la muerte; quedaos aquí, y velad conmigo."
          }
        ]
      },
      {
        "ref": "2 Timoteo 1:7",
        "verses": [
          {
            "n": 7,
            "text": "Porque no nos ha dado Dios el espíritu de temor, sino [el] de fortaleza, y de amor, y de templanza."
          }
        ]
      }
    ]
  },
  {
    "id": 2,
    "prompt": "Dios nos ama más cuando somos obedientes.",
    "correct": 1,
    "why": "La obediencia importa, pero no compra el amor ni la salvación. Dios tomó la iniciativa cuando aún éramos pecadores.",
    "example": "Si cometes un error, reconócelo y vuelve a Dios en vez de esconderte por creer que ya no te ama.",
    "scripture": [
      {
        "ref": "Romanos 5:8",
        "verses": [
          {
            "n": 8,
            "text": "Mas Dios encarece su caridad para con nosotros, porque siendo aún pecadores, Cristo murió por nosotros."
          }
        ]
      },
      {
        "ref": "Efesios 2:8–10",
        "verses": [
          {
            "n": 8,
            "text": "Porque por gracia sois salvos por la fe; y esto no de vosotros, [pues es] don de Dios:"
          },
          {
            "n": 9,
            "text": "No por obras, para que nadie se gloríe."
          },
          {
            "n": 10,
            "text": "Porque somos hechura suya, criados en Cristo Jesús para buenas obras, las cuales Dios preparó para que anduviésemos en ellas."
          }
        ]
      }
    ]
  },
  {
    "id": 3,
    "prompt": "Debemos perdonar como Cristo nos perdonó; por eso también debemos recuperar inmediatamente la confianza.",
    "correct": 2,
    "why": "El llamado a perdonar es bíblico. No implica ignorar el daño ni eliminar los límites prudentes; reconciliación y confianza requieren condiciones y tiempo.",
    "example": "Perdona una ofensa sin exponerte de nuevo a una conducta dañina.",
    "scripture": [
      {
        "ref": "Colosenses 3:13",
        "verses": [
          {
            "n": 13,
            "text": "Sufriéndoos los unos á los otros, y perdonándoos los unos á los otros si alguno tuviere queja del otro: de la manera que Cristo os perdonó, así también hacedlo vosotros."
          }
        ]
      },
      {
        "ref": "Proverbios 22:3",
        "verses": [
          {
            "n": 3,
            "text": "El avisado ve el mal, y escóndese: mas los simples pasan, y reciben el daño."
          }
        ]
      }
    ]
  },
  {
    "id": 4,
    "prompt": "Si tenemos suficiente fe, todos nuestros problemas terminarán solucionándose como esperamos.",
    "correct": 1,
    "why": "Hebreos muestra creyentes fieles que atravesaron sufrimiento. La fe no garantiza que todo ocurra según nuestros deseos.",
    "example": "Puedes orar por una oportunidad laboral y seguir confiando en Dios aunque la respuesta sea distinta.",
    "scripture": [
      {
        "ref": "Hebreos 11:35–39",
        "verses": [
          {
            "n": 35,
            "text": "Las mujeres recibieron sus muertos por resurrección; unos fueron estirados, no aceptando el rescate, para ganar mejor resurrección;"
          },
          {
            "n": 36,
            "text": "Otros experimentaron vituperios y azotes; y á más de esto prisiones y cárceles;"
          },
          {
            "n": 37,
            "text": "Fueron apedreados, aserrados, tentados, muertos á cuchillo; anduvieron de acá para allá [cubiertos] de pieles de ovejas y de cabras, pobres, angustiados, maltratados;"
          },
          {
            "n": 38,
            "text": "De los cuales el mundo no era digno; perdidos por los desiertos, por los montes, por las cuevas y por las cavernas de la tierra."
          },
          {
            "n": 39,
            "text": "Y todos éstos, aprobados por testimonio de la fe, no recibieron la promesa;"
          }
        ]
      },
      {
        "ref": "Juan 16:33",
        "verses": [
          {
            "n": 33,
            "text": "Estas cosas os he hablado, para que en mí tengáis paz. En el mundo tendréis aflicción: mas confiad, yo he vencido al mundo."
          }
        ]
      }
    ]
  },
  {
    "id": 5,
    "prompt": "Podemos tener paz incluso antes de haber solucionado nuestros problemas.",
    "correct": 0,
    "why": "Jesús ofrece paz en medio de la dificultad; Pablo relaciona la oración y gratitud con la paz que guarda el corazón.",
    "example": "Frente a una deuda, puedes orar y preparar un plan responsable sin dejar que la ansiedad tome todas las decisiones.",
    "scripture": [
      {
        "ref": "Juan 14:27",
        "verses": [
          {
            "n": 27,
            "text": "La paz os dejo, mi paz os doy: no como el mundo [la] da, yo os [la] doy. No se turbe vuestro corazón, ni tenga miedo."
          }
        ]
      },
      {
        "ref": "Filipenses 4:6–7",
        "verses": [
          {
            "n": 6,
            "text": "Por nada estéis afanosos; sino sean notorias vuestras peticiones delante de Dios en toda oración y ruego, con hacimiento de gracias."
          },
          {
            "n": 7,
            "text": "Y la paz de Dios, que sobrepuja todo entendimiento, guardará vuestros corazones y vuestros entendimientos en Cristo Jesús."
          }
        ]
      }
    ]
  },
  {
    "id": 6,
    "prompt": "La paz de Dios es real; por eso, si una decisión me produce paz, necesariamente viene de Dios.",
    "correct": 2,
    "why": "La primera parte es bíblica, pero una sensación de calma no demuestra el origen divino de una decisión. Debemos examinarla.",
    "example": "Evitar una conversación incómoda puede darte tranquilidad, aunque hablar con amor sea lo correcto.",
    "scripture": [
      {
        "ref": "Proverbios 14:12",
        "verses": [
          {
            "n": 12,
            "text": "Hay camino que al hombre parece derecho; empero su fin son caminos de muerte."
          }
        ]
      },
      {
        "ref": "1 Tesalonicenses 5:21",
        "verses": [
          {
            "n": 21,
            "text": "Examinadlo todo; retened lo bueno."
          }
        ]
      },
      {
        "ref": "Juan 14:27",
        "verses": [
          {
            "n": 27,
            "text": "La paz os dejo, mi paz os doy: no como el mundo [la] da, yo os [la] doy. No se turbe vuestro corazón, ni tenga miedo."
          }
        ]
      }
    ]
  },
  {
    "id": 7,
    "prompt": "Como somos salvos por gracia, nuestras acciones ya no tienen importancia.",
    "correct": 2,
    "why": "La salvación es un regalo de Dios, no un salario por obras. Precisamente por eso fuimos creados para buenas obras y no para continuar en pecado.",
    "example": "No necesitas ganarte el amor de Dios, pero sí reconocer y reparar el daño que causes.",
    "scripture": [
      {
        "ref": "Efesios 2:8–10",
        "verses": [
          {
            "n": 8,
            "text": "Porque por gracia sois salvos por la fe; y esto no de vosotros, [pues es] don de Dios:"
          },
          {
            "n": 9,
            "text": "No por obras, para que nadie se gloríe."
          },
          {
            "n": 10,
            "text": "Porque somos hechura suya, criados en Cristo Jesús para buenas obras, las cuales Dios preparó para que anduviésemos en ellas."
          }
        ]
      },
      {
        "ref": "Romanos 6:1–2",
        "verses": [
          {
            "n": 1,
            "text": "¿PUES qué diremos? Perseveraremos en pecado para que la gracia crezca?"
          },
          {
            "n": 2,
            "text": "En ninguna manera. Porque los que somos muertos al pecado, ¿cómo viviremos aún en él?"
          }
        ]
      }
    ]
  },
  {
    "id": 8,
    "prompt": "Amar a una persona significa evitar decirle cualquier cosa que pueda incomodarla.",
    "correct": 1,
    "why": "El amor no exige ocultar la verdad; enseña a comunicarla con amor y respeto.",
    "example": "Puedes señalar una conducta dañina de un amigo sin humillarlo.",
    "scripture": [
      {
        "ref": "Efesios 4:15",
        "verses": [
          {
            "n": 15,
            "text": "Antes siguiendo la verdad en amor, crezcamos en todas cosas en aquel que es la cabeza, [á saber], Cristo;"
          }
        ]
      },
      {
        "ref": "Proverbios 27:6",
        "verses": [
          {
            "n": 6,
            "text": "Fieles son las heridas del que ama; pero importunos los besos del que aborrece."
          }
        ]
      }
    ]
  },
  {
    "id": 9,
    "prompt": "Una persona puede conocer mucho de la Biblia y seguir sin renovar su manera de pensar.",
    "correct": 0,
    "why": "Santiago distingue oír de hacer; Romanos habla de transformación mediante la renovación del entendimiento.",
    "example": "Memorizar un texto sobre paciencia no sustituye practicarla en una discusión familiar.",
    "scripture": [
      {
        "ref": "Santiago 1:22–25",
        "verses": [
          {
            "n": 22,
            "text": "Mas sed hacedores de la palabra, y no tan solamente oidores, engañándoos á vosotros mismos."
          },
          {
            "n": 23,
            "text": "Porque si alguno oye la palabra, y no la pone por obra, este tal es semejante al hombre que considera en un espejo su rostro natural."
          },
          {
            "n": 24,
            "text": "Porque él se consideró á sí mismo, y se fué, y luego se olvidó qué tal era."
          },
          {
            "n": 25,
            "text": "Mas el que hubiere mirado atentamente en la perfecta ley, [que es] la de la libertad, y perseverado [en ella], no siendo oidor olvidadizo, sino hacedor de la obra, este tal será bienaventurado en su hecho."
          }
        ]
      },
      {
        "ref": "Romanos 12:2",
        "verses": [
          {
            "n": 2,
            "text": "Y no os conforméis á este siglo; mas reformaos por la renovación de vuestro entendimiento, para que experimentéis cuál sea la buena voluntad de Dios, agradable y perfecta."
          }
        ]
      }
    ]
  },
  {
    "id": 10,
    "prompt": "Dios conoce nuestras necesidades antes de pedirle; por eso no es necesario que oremos.",
    "correct": 2,
    "why": "Jesús confirma que el Padre conoce nuestras necesidades e inmediatamente enseña a orar. La oración expresa nuestra relación con Él.",
    "example": "Habla con Dios de lo que estás viviendo, aunque Él ya lo sepa.",
    "scripture": [
      {
        "ref": "Mateo 6:8–9",
        "verses": [
          {
            "n": 8,
            "text": "No os hagáis, pues, semejantes á ellos; porque vuestro Padre sabe de qué cosas tenéis necesidad, antes que vosotros le pidáis."
          },
          {
            "n": 9,
            "text": "Vosotros pues, oraréis así: Padre nuestro que estás en los cielos, santificado sea tu nombre."
          }
        ]
      },
      {
        "ref": "Filipenses 4:6",
        "verses": [
          {
            "n": 6,
            "text": "Por nada estéis afanosos; sino sean notorias vuestras peticiones delante de Dios en toda oración y ruego, con hacimiento de gracias."
          }
        ]
      }
    ]
  },
  {
    "id": 11,
    "prompt": "Hacer algo bueno por otra persona es valioso; por eso esperar siempre algo a cambio expresa plenamente el amor de Cristo.",
    "correct": 2,
    "why": "Jesús llama a amar incluso cuando no habrá reciprocidad. La bondad no debe convertirse en una transacción.",
    "example": "Ayuda a alguien que no puede devolverte el favor.",
    "scripture": [
      {
        "ref": "Lucas 6:32–35",
        "verses": [
          {
            "n": 32,
            "text": "Porque si amáis á los que os aman, ¿qué gracias tendréis? porque también los pecadores aman á los que los aman."
          },
          {
            "n": 33,
            "text": "Y si hiciereis bien á los que os hacen bien, ¿qué gracias tendréis? porque también los pecadores hacen lo mismo."
          },
          {
            "n": 34,
            "text": "Y si prestareis á aquellos de quienes esperáis recibir, ¿qué gracias tendréis? porque también los pecadores prestan á los pecadores, para recibir otro tanto."
          },
          {
            "n": 35,
            "text": "Amad, pues, á vuestros enemigos, y haced bien, y prestad, no esperando de ello nada; y será vuestro galardón grande, y seréis hijos del Altísimo: porque él es benigno para con los ingratos y malos."
          }
        ]
      }
    ]
  },
  {
    "id": 12,
    "prompt": "Podemos crecer en las dificultades; por eso sabemos que cada problema fue permitido por Dios para enseñarnos una lección específica.",
    "correct": 2,
    "why": "Santiago enseña que las pruebas pueden producir paciencia. No podemos deducir de ello que conocemos una explicación específica de cada sufrimiento.",
    "example": "Acompaña a alguien que sufre sin atribuir automáticamente su dolor a una lección que Dios quiso darle.",
    "scripture": [
      {
        "ref": "Santiago 1:2–4",
        "verses": [
          {
            "n": 2,
            "text": "Hermanos míos, tened por sumo gozo cuando cayereis en diversas tentaciones;"
          },
          {
            "n": 3,
            "text": "Sabiendo que la prueba de vuestra fe obra paciencia."
          },
          {
            "n": 4,
            "text": "Mas tenga la paciencia perfecta [su] obra, para que seáis perfectos y cabales, sin faltar en alguna cosa."
          }
        ]
      },
      {
        "ref": "Juan 9:1–3",
        "verses": [
          {
            "n": 1,
            "text": "Y PASANDO [Jesús], vió un hombre ciego desde su nacimiento."
          },
          {
            "n": 2,
            "text": "Y preguntáronle sus discípulos, diciendo: Rabbí, ¿quién pecó, éste ó sus padres, para que naciese ciego?"
          },
          {
            "n": 3,
            "text": "Respondió Jesús: Ni éste pecó, ni sus padres: mas para que las obras de Dios se manifiesten en él."
          }
        ]
      }
    ]
  },
  {
    "id": 13,
    "prompt": "Reconocer que necesitamos ayuda puede ser una demostración de fe.",
    "correct": 0,
    "why": "La vida cristiana incluye llevar las cargas de otros y orar unos por otros. La fe no exige autosuficiencia.",
    "example": "Pide apoyo a una persona de confianza cuando una dificultad te supera.",
    "scripture": [
      {
        "ref": "Gálatas 6:2",
        "verses": [
          {
            "n": 2,
            "text": "Sobrellevad los unos las cargas de los otros; y cumplid así la ley de Cristo."
          }
        ]
      },
      {
        "ref": "Santiago 5:16",
        "verses": [
          {
            "n": 16,
            "text": "Confesaos vuestras faltas unos á otros, y rogad los unos por los otros, para que seáis sanos; la oración del justo, obrando eficazmente, puede mucho."
          }
        ]
      }
    ]
  },
  {
    "id": 14,
    "prompt": "Si Cristo vive en nosotros, nuestra primera reacción siempre debería ser correcta.",
    "correct": 1,
    "why": "Cristo vive en los creyentes, pero Pablo nos llama a andar en el Espíritu y renovar la mente. Una reacción impulsiva no es automáticamente madura.",
    "example": "Antes de responder a un mensaje ofensivo, haz una pausa y decide cómo actuar.",
    "scripture": [
      {
        "ref": "Gálatas 2:20",
        "verses": [
          {
            "n": 20,
            "text": "Con Cristo estoy juntamente crucificado, y vivo, no ya yo, mas vive Cristo en mí: y lo que ahora vivo en la carne, [lo] vivo en la fe del Hijo de Dios, el cual me amó, y se entregó á sí mismo por mí."
          }
        ]
      },
      {
        "ref": "Gálatas 5:16–17",
        "verses": [
          {
            "n": 16,
            "text": "Digo pues: Andad en el Espíritu, y no satisfagáis la concupiscencia de la carne."
          },
          {
            "n": 17,
            "text": "Porque la carne codicia contra el Espíritu, y el Espíritu contra la carne: y estas cosas se oponen la una á la otra, para que no hagáis lo que quisiereis."
          }
        ]
      },
      {
        "ref": "Romanos 12:2",
        "verses": [
          {
            "n": 2,
            "text": "Y no os conforméis á este siglo; mas reformaos por la renovación de vuestro entendimiento, para que experimentéis cuál sea la buena voluntad de Dios, agradable y perfecta."
          }
        ]
      }
    ]
  },
  {
    "id": 15,
    "prompt": "Podemos hacer lo correcto por razones equivocadas.",
    "correct": 0,
    "why": "Jesús advierte sobre practicar buenas obras para ser vistos. Pablo enseña que incluso actos extraordinarios sin amor carecen de valor.",
    "example": "Haz un favor sin publicarlo ni utilizarlo para ganar reconocimiento.",
    "scripture": [
      {
        "ref": "Mateo 6:1–4",
        "verses": [
          {
            "n": 1,
            "text": "MIRAD que no hagáis vuestra justicia delante de los hombres, para ser vistos de ellos: de otra manera no tendréis merced de vuestro Padre que está en los cielos."
          },
          {
            "n": 2,
            "text": "Cuando pues haces limosna, no hagas tocar trompeta delante de ti, como hacen los hipócritas en las sinagogas y en las plazas, para ser estimados de los hombres: de cierto os digo, que ya tienen su recompensa."
          },
          {
            "n": 3,
            "text": "Mas cuando tú haces limosna, no sepa tu izquierda lo que hace tu derecha;"
          },
          {
            "n": 4,
            "text": "Para que sea tu limosna en secreto: y tu Padre que ve en secreto, él te recompensará en público."
          }
        ]
      },
      {
        "ref": "1 Corintios 13:3",
        "verses": [
          {
            "n": 3,
            "text": "Y si repartiese toda mi hacienda para dar de comer [á pobres], y si entregase mi cuerpo para ser quemado, y no tengo caridad, de nada me sirve."
          }
        ]
      }
    ]
  },
  {
    "id": 16,
    "prompt": "Si una persona no cambia después de que la perdonamos, nuestro perdón no sirvió de nada.",
    "correct": 1,
    "why": "La paz con otros no siempre está bajo nuestro control. Perdonar no depende de obtener un cambio inmediato en quien nos ofendió.",
    "example": "Puedes dejar de alimentar el resentimiento y conservar límites mientras la otra persona decide cómo actuar.",
    "scripture": [
      {
        "ref": "Romanos 12:18",
        "verses": [
          {
            "n": 18,
            "text": "Si se puede hacer, cuanto está en vosotros, tened paz con todos los hombres."
          }
        ]
      },
      {
        "ref": "Colosenses 3:13",
        "verses": [
          {
            "n": 13,
            "text": "Sufriéndoos los unos á los otros, y perdonándoos los unos á los otros si alguno tuviere queja del otro: de la manera que Cristo os perdonó, así también hacedlo vosotros."
          }
        ]
      }
    ]
  },
  {
    "id": 17,
    "prompt": "Debemos agradecer lo que tenemos; por eso buscar mejores oportunidades demuestra falta de gratitud.",
    "correct": 2,
    "why": "Pablo aprendió a estar contento en distintas situaciones. Eso no exige quedarse inmóvil ni abandonar metas responsables.",
    "example": "Puedes valorar tu trabajo actual mientras te preparas para una nueva oportunidad.",
    "scripture": [
      {
        "ref": "Filipenses 4:11–13",
        "verses": [
          {
            "n": 11,
            "text": "No lo digo en razón de indigencia, pues he aprendido á contentarme con lo que tengo."
          },
          {
            "n": 12,
            "text": "Sé estar humillado, y sé tener abundancia: en todo y por todo estoy enseñado, así para hartura como para hambre, así para tener abundancia como para padecer necesidad."
          },
          {
            "n": 13,
            "text": "Todo lo puedo en Cristo que me fortalece."
          }
        ]
      },
      {
        "ref": "Filipenses 3:13–14",
        "verses": [
          {
            "n": 13,
            "text": "Hermanos, yo mismo no hago cuenta de haber[lo] ya alcanzado; pero una cosa [hago]: olvidando ciertamente lo que queda atrás, y extendiéndome á lo que está delante,"
          },
          {
            "n": 14,
            "text": "Prosigo al blanco, al premio de la soberana vocación de Dios en Cristo Jesús."
          }
        ]
      }
    ]
  },
  {
    "id": 18,
    "prompt": "Podemos estar haciendo muchas cosas para Dios y descuidar nuestra relación con Él.",
    "correct": 0,
    "why": "Marta servía, pero Jesús señaló la importancia de escuchar su enseñanza. Servir no reemplaza la relación con Dios.",
    "example": "Reserva tiempo para escuchar, orar y leer la Palabra, además de cumplir tus tareas.",
    "scripture": [
      {
        "ref": "Lucas 10:38–42",
        "verses": [
          {
            "n": 38,
            "text": "Y aconteció que yendo, entró él en una aldea: y una mujer llamada Marta, le recibió en su casa."
          },
          {
            "n": 39,
            "text": "Y ésta tenía una hermana que se llamaba María, la cual sentándose á los pies de Jesús, oía su palabra."
          },
          {
            "n": 40,
            "text": "Empero Marta se distraía en muchos servicios; y sobreviniendo, dice: Señor, ¿no tienes cuidado que mi hermana me deja servir sola? Dile pues, que me ayude."
          },
          {
            "n": 41,
            "text": "Pero respondiendo Jesús, le dijo: Marta, Marta, cuidadosa estás, y con las muchas cosas estás turbada:"
          },
          {
            "n": 42,
            "text": "Empero una cosa es necesaria; y María escogió la buena parte, la cual no le será quitada."
          }
        ]
      }
    ]
  },
  {
    "id": 19,
    "prompt": "Nuestro valor no depende de opiniones ajenas; por eso las críticas nunca deberían afectarnos ni hacernos cambiar.",
    "correct": 2,
    "why": "No debemos vivir buscando aprobación, pero una corrección sabia puede ayudarnos a crecer. Sentir dolor no anula nuestra identidad.",
    "example": "Si un familiar te señala un error real, escucha con humildad antes de defenderte.",
    "scripture": [
      {
        "ref": "Gálatas 1:10",
        "verses": [
          {
            "n": 10,
            "text": "Porque, ¿persuado yo ahora á hombres ó á Dios? ¿ó busco de agradar á hombres? Cierto, que si todavía agradara á los hombres, no sería siervo de Cristo."
          }
        ]
      },
      {
        "ref": "Proverbios 12:1",
        "verses": [
          {
            "n": 1,
            "text": "EL que ama la corrección ama la sabiduría: mas el que aborrece la reprensión, es ignorante."
          }
        ]
      },
      {
        "ref": "Efesios 2:10",
        "verses": [
          {
            "n": 10,
            "text": "Porque somos hechura suya, criados en Cristo Jesús para buenas obras, las cuales Dios preparó para que anduviésemos en ellas."
          }
        ]
      }
    ]
  },
  {
    "id": 20,
    "prompt": "Es posible tener razón en una discusión y, aun así, actuar de una manera contraria al carácter de Cristo.",
    "correct": 0,
    "why": "La verdad debe comunicarse con amor; tener conocimiento no reemplaza la paciencia ni la bondad.",
    "example": "En una discusión, defiende lo correcto sin insultar, ridiculizar ni humillar.",
    "scripture": [
      {
        "ref": "Efesios 4:15",
        "verses": [
          {
            "n": 15,
            "text": "Antes siguiendo la verdad en amor, crezcamos en todas cosas en aquel que es la cabeza, [á saber], Cristo;"
          }
        ]
      },
      {
        "ref": "1 Corintios 13:1–2",
        "verses": [
          {
            "n": 1,
            "text": "SI yo hablase lenguas humanas y angélicas, y no tengo caridad, vengo á ser [como] metal que resuena, ó címbalo que retiñe."
          },
          {
            "n": 2,
            "text": "Y si tuviese profecía, y entendiese todos los misterios y toda ciencia; y si tuviese toda la fe, de tal manera que traspasase los montes, y no tengo caridad, nada soy."
          }
        ]
      },
      {
        "ref": "Gálatas 5:22–23",
        "verses": [
          {
            "n": 22,
            "text": "Mas el fruto del Espíritu es: caridad, gozo, paz, tolerancia, benignidad, bondad, fe,"
          },
          {
            "n": 23,
            "text": "Mansedumbre, templanza: contra tales cosas no hay ley."
          }
        ]
      }
    ]
  }
];
if(typeof module!=="undefined")module.exports=QUESTIONS;
