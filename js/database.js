const CHARACTER_DB = [
  {
    "id": 1,
    "character": "Batman",
    "category": "Superhéroe",
    "difficulty": "Fácil",
    "emojis": "🦇🌃🖤",
    "hints": [
      "Es un superhéroe.",
      "Protege Gotham.",
      "No tiene poderes."
    ],
    "answers": [
      "batman",
      "bruce wayne"
    ]
  },
  {
    "id": 2,
    "character": "Superman",
    "category": "Superhéroe",
    "difficulty": "Fácil",
    "emojis": "🦸‍♂️☀️🟥",
    "hints": [
      "Viene de otro planeta.",
      "Trabaja como periodista.",
      "Es muy poderoso."
    ],
    "answers": [
      "superman",
      "clark kent"
    ]
  },
  {
    "id": 3,
    "character": "Iron Man",
    "category": "Superhéroe",
    "difficulty": "Fácil",
    "emojis": "🤖🔥🛡️",
    "hints": [
      "Es un genio millonario.",
      "Usa una armadura tecnológica.",
      "Su nombre es Tony Stark."
    ],
    "answers": [
      "iron man",
      "tony stark"
    ]
  },
  {
    "id": 4,
    "character": "Thor",
    "category": "Superhéroe",
    "difficulty": "Fácil",
    "emojis": "⚡🔨🌩️",
    "hints": [
      "Es un dios nórdico.",
      "Usa un martillo legendario.",
      "Controla el rayo."
    ],
    "answers": [
      "thor"
    ]
  },
  {
    "id": 5,
    "character": "Hulk",
    "category": "Superhéroe",
    "difficulty": "Fácil",
    "emojis": "💚💥😡",
    "hints": [
      "Se transforma con la ira.",
      "Es enorme y verde.",
      "Su identidad es Bruce Banner."
    ],
    "answers": [
      "hulk",
      "bruce banner"
    ]
  },
  {
    "id": 6,
    "character": "Flash",
    "category": "Superhéroe",
    "difficulty": "Media",
    "emojis": "💨⚡🏃",
    "hints": [
      "Es extremadamente veloz.",
      "Corre a velocidad sobrehumana.",
      "Forma parte de la Liga de la Justicia."
    ],
    "answers": [
      "flash",
      "barry allen"
    ]
  },
  {
    "id": 7,
    "character": "Wonder Woman",
    "category": "Superhéroe",
    "difficulty": "Media",
    "emojis": "👑🛡️⚔️",
    "hints": [
      "Es una guerrera amazona.",
      "Usa un lazo dorado.",
      "Su nombre es Diana Prince."
    ],
    "answers": [
      "wonder woman",
      "diana prince"
    ]
  },
  {
    "id": 8,
    "character": "Doctor Strange",
    "category": "Superhéroe",
    "difficulty": "Media",
    "emojis": "🌀🧙‍♂️⏳",
    "hints": [
      "Es un maestro de las artes místicas.",
      "Manipula portales.",
      "Fue un cirujano famoso."
    ],
    "answers": [
      "doctor strange",
      "stephen strange"
    ]
  },
  {
    "id": 9,
    "character": "Deadpool",
    "category": "Superhéroe",
    "difficulty": "Media",
    "emojis": "🔫💀🟥",
    "hints": [
      "Rompe la cuarta pared.",
      "Tiene mucho humor negro.",
      "Su nombre es Wade Wilson."
    ],
    "answers": [
      "deadpool",
      "wade wilson"
    ]
  },
  {
    "id": 10,
    "character": "Aquaman",
    "category": "Superhéroe",
    "difficulty": "Media",
    "emojis": "🌊🐟👑",
    "hints": [
      "Gobierna los océanos.",
      "Habla con criaturas marinas.",
      "Es rey de Atlantis."
    ],
    "answers": [
      "aquaman",
      "arthur curry"
    ]
  },
  {
    "id": 11,
    "character": "Spider-Man",
    "category": "Superhéroe",
    "difficulty": "Fácil",
    "emojis": "🕷️🏙️🕸️",
    "hints": [
      "Es un héroe arácnido.",
      "Escala paredes.",
      "Su nombre es Peter Parker."
    ],
    "answers": [
      "spider-man",
      "spiderman",
      "peter parker"
    ]
  },
  {
    "id": 12,
    "character": "Captain America",
    "category": "Superhéroe",
    "difficulty": "Fácil",
    "emojis": "🛡️⭐🇺🇸",
    "hints": [
      "Usa un escudo indestructible.",
      "Es un símbolo de valor.",
      "Su nombre es Steve Rogers."
    ],
    "answers": [
      "captain america",
      "capitan america",
      "steve rogers"
    ]
  },
  {
    "id": 13,
    "character": "Black Panther",
    "category": "Superhéroe",
    "difficulty": "Media",
    "emojis": "🐾👑⚫",
    "hints": [
      "Es el rey de Wakanda.",
      "Su traje es de vibranium.",
      "Su nombre es T'Challa."
    ],
    "answers": [
      "black panther",
      "pantera negra",
      "tchalla",
      "t'challa"
    ]
  },
  {
    "id": 14,
    "character": "Ant-Man",
    "category": "Superhéroe",
    "difficulty": "Media",
    "emojis": "🐜📏🧪",
    "hints": [
      "Puede hacerse muy pequeño.",
      "Habla con hormigas.",
      "Su nombre es Scott Lang."
    ],
    "answers": [
      "ant-man",
      "hombre hormiga",
      "scott lang"
    ]
  },
  {
    "id": 15,
    "character": "Hawkeye",
    "category": "Superhéroe",
    "difficulty": "Media",
    "emojis": "🏹🎯🧥",
    "hints": [
      "Es un arquero experto.",
      "No necesita poderes.",
      "Forma parte de los Vengadores."
    ],
    "answers": [
      "hawkeye",
      "ojo de halcon",
      "clint barton"
    ]
  },
  {
    "id": 16,
    "character": "Scarlet Witch",
    "category": "Superhéroe",
    "difficulty": "Difícil",
    "emojis": "🔮🟥✨",
    "hints": [
      "Domina la magia del caos.",
      "Su poder altera la realidad.",
      "Su nombre es Wanda Maximoff."
    ],
    "answers": [
      "scarlet witch",
      "bruja escarlata",
      "wanda maximoff"
    ]
  },
  {
    "id": 17,
    "character": "Vision",
    "category": "Superhéroe",
    "difficulty": "Difícil",
    "emojis": "🤖💎🧠",
    "hints": [
      "Es un ser sintético.",
      "Tiene una gema en la frente.",
      "Puede atravesar objetos."
    ],
    "answers": [
      "vision",
      "visión"
    ]
  },
  {
    "id": 18,
    "character": "Green Lantern",
    "category": "Superhéroe",
    "difficulty": "Difícil",
    "emojis": "💚🔦🌌",
    "hints": [
      "Usa un anillo de poder.",
      "Su energía es verde.",
      "Es un guardián del espacio."
    ],
    "answers": [
      "green lantern",
      "linterna verde",
      "hal jordan"
    ]
  },
  {
    "id": 19,
    "character": "Wolverine",
    "category": "Superhéroe",
    "difficulty": "Media",
    "emojis": "🦁🔪🧬",
    "hints": [
      "Tiene garras de metal.",
      "Posee factor curativo.",
      "También se llama Logan."
    ],
    "answers": [
      "wolverine",
      "logan"
    ]
  },
  {
    "id": 20,
    "character": "Daredevil",
    "category": "Superhéroe",
    "difficulty": "Difícil",
    "emojis": "🎯🟥👊",
    "hints": [
      "Es un héroe ciego.",
      "Sus sentidos están agudizados.",
      "Protege Hell's Kitchen."
    ],
    "answers": [
      "daredevil",
      "matt murdock"
    ]
  },
  {
    "id": 21,
    "character": "Harry Potter",
    "category": "Película",
    "difficulty": "Fácil",
    "emojis": "⚡🪄🦉",
    "hints": [
      "Es un joven mago.",
      "Estudia en Hogwarts.",
      "Tiene una cicatriz en la frente."
    ],
    "answers": [
      "harry potter"
    ]
  },
  {
    "id": 22,
    "character": "Jack Sparrow",
    "category": "Película",
    "difficulty": "Fácil",
    "emojis": "🏴‍☠️🧭🐦",
    "hints": [
      "Es un pirata muy peculiar.",
      "Navega los mares del Caribe.",
      "Su barco es legendario."
    ],
    "answers": [
      "jack sparrow",
      "capitan jack sparrow"
    ]
  },
  {
    "id": 23,
    "character": "Elsa",
    "category": "Película",
    "difficulty": "Fácil",
    "emojis": "❄️👑💙",
    "hints": [
      "Controla el hielo.",
      "Vive en un reino de nieve.",
      "Dice que no hay que dejarla caer."
    ],
    "answers": [
      "elsa"
    ]
  },
  {
    "id": 24,
    "character": "Shrek",
    "category": "Película",
    "difficulty": "Fácil",
    "emojis": "🟩🧅🏰",
    "hints": [
      "Es un ogro.",
      "Vive en un pantano.",
      "Odía las capas de cebolla, como él mismo dice."
    ],
    "answers": [
      "shrek"
    ]
  },
  {
    "id": 25,
    "character": "Simba",
    "category": "Película",
    "difficulty": "Fácil",
    "emojis": "🦁🌅👑",
    "hints": [
      "Es un león.",
      "Tiene una historia de reino.",
      "Su padre es Mufasa."
    ],
    "answers": [
      "simba"
    ]
  },
  {
    "id": 26,
    "character": "Woody",
    "category": "Película",
    "difficulty": "Fácil",
    "emojis": "🤠🧸⭐",
    "hints": [
      "Es un vaquero juguete.",
      "Es muy leal.",
      "Proviene de Toy Story."
    ],
    "answers": [
      "woody"
    ]
  },
  {
    "id": 27,
    "character": "Buzz Lightyear",
    "category": "Película",
    "difficulty": "Fácil",
    "emojis": "🚀🪐🤖",
    "hints": [
      "Cree que es un guardián espacial.",
      "Tiene traje de astronauta.",
      "Su frase es muy famosa."
    ],
    "answers": [
      "buzz lightyear"
    ]
  },
  {
    "id": 28,
    "character": "Moana",
    "category": "Película",
    "difficulty": "Media",
    "emojis": "🌊🛶🌺",
    "hints": [
      "Es una exploradora del océano.",
      "Viene de una isla.",
      "Busca salvar a su pueblo."
    ],
    "answers": [
      "moana"
    ]
  },
  {
    "id": 29,
    "character": "Mulan",
    "category": "Película",
    "difficulty": "Media",
    "emojis": "🐉⚔️🌸",
    "hints": [
      "Se disfraza de guerrero.",
      "Es una heroína valiente.",
      "Defiende el honor de su familia."
    ],
    "answers": [
      "mulan"
    ]
  },
  {
    "id": 30,
    "character": "Indiana Jones",
    "category": "Película",
    "difficulty": "Media",
    "emojis": "🧢🗿🪨",
    "hints": [
      "Es un arqueólogo aventurero.",
      "Busca reliquias antiguas.",
      "Usa látigo y sombrero."
    ],
    "answers": [
      "indiana jones",
      "indy"
    ]
  },
  {
    "id": 31,
    "character": "Darth Vader",
    "category": "Película",
    "difficulty": "Difícil",
    "emojis": "🌑🎭🗡️",
    "hints": [
      "Es un villano icónico.",
      "Respira de forma mecánica.",
      "Pertenece a Star Wars."
    ],
    "answers": [
      "darth vader"
    ]
  },
  {
    "id": 32,
    "character": "Luke Skywalker",
    "category": "Película",
    "difficulty": "Difícil",
    "emojis": "🌌🗡️🤍",
    "hints": [
      "Es un Jedi.",
      "Tiene una gran saga familiar.",
      "Su padre es muy famoso."
    ],
    "answers": [
      "luke skywalker"
    ]
  },
  {
    "id": 33,
    "character": "Yoda",
    "category": "Película",
    "difficulty": "Media",
    "emojis": "🟢🧙‍♂️👂",
    "hints": [
      "Habla de forma peculiar.",
      "Es un maestro Jedi.",
      "Es pequeño y sabio."
    ],
    "answers": [
      "yoda"
    ]
  },
  {
    "id": 34,
    "character": "Frodo Baggins",
    "category": "Película",
    "difficulty": "Difícil",
    "emojis": "💍🧝‍♂️🗺️",
    "hints": [
      "Carga una misión muy peligrosa.",
      "Lleva un anillo.",
      "Vive una gran aventura en la Tierra Media."
    ],
    "answers": [
      "frodo baggins",
      "frodo"
    ]
  },
  {
    "id": 35,
    "character": "Hermione Granger",
    "category": "Película",
    "difficulty": "Fácil",
    "emojis": "📚🪄🦁",
    "hints": [
      "Es muy brillante en magia.",
      "Mejor amiga de Harry.",
      "Ama estudiar."
    ],
    "answers": [
      "hermione granger",
      "hermione"
    ]
  },
  {
    "id": 36,
    "character": "Katniss Everdeen",
    "category": "Película",
    "difficulty": "Difícil",
    "emojis": "🏹🔥🐦",
    "hints": [
      "Es arquera.",
      "Proviene de una distopía.",
      "El sinsajo es su símbolo."
    ],
    "answers": [
      "katniss everdeen",
      "katniss"
    ]
  },
  {
    "id": 37,
    "character": "Belle",
    "category": "Película",
    "difficulty": "Fácil",
    "emojis": "🌹📖🏰",
    "hints": [
      "Le gusta leer.",
      "Es de un cuento clásico.",
      "Se enamora de una bestia."
    ],
    "answers": [
      "belle"
    ]
  },
  {
    "id": 38,
    "character": "Ariel",
    "category": "Película",
    "difficulty": "Fácil",
    "emojis": "🧜‍♀️🐠🌊",
    "hints": [
      "Es una sirena.",
      "Quiere vivir en la superficie.",
      "Tiene una voz inolvidable."
    ],
    "answers": [
      "ariel"
    ]
  },
  {
    "id": 39,
    "character": "Peter Pan",
    "category": "Película",
    "difficulty": "Media",
    "emojis": "🧚‍♂️🌙🏴‍☠️",
    "hints": [
      "Nunca quiere crecer.",
      "Vive aventuras en Nunca Jamás.",
      "Se enfrenta a un capitán pirata."
    ],
    "answers": [
      "peter pan"
    ]
  },
  {
    "id": 40,
    "character": "Neo",
    "category": "Película",
    "difficulty": "Extrema",
    "emojis": "🕶️💊💻",
    "hints": [
      "Ve la realidad de otra forma.",
      "Pertenece a una trilogía famosa.",
      "Elige la pastilla roja o azul."
    ],
    "answers": [
      "neo"
    ]
  },
  {
    "id": 41,
    "character": "Walter White",
    "category": "Serie",
    "difficulty": "Fácil",
    "emojis": "🧪👓🏜️",
    "hints": [
      "Es profesor de química.",
      "Su apodo es Heisenberg.",
      "Su historia gira alrededor del crimen."
    ],
    "answers": [
      "walter white",
      "heisenberg"
    ]
  },
  {
    "id": 42,
    "character": "Jon Snow",
    "category": "Serie",
    "difficulty": "Fácil",
    "emojis": "❄️🗡️🐺",
    "hints": [
      "Vive entre el hielo y la guerra.",
      "Pertenece a Game of Thrones.",
      "Se le relaciona con los Stark."
    ],
    "answers": [
      "jon snow"
    ]
  },
  {
    "id": 43,
    "character": "Eleven",
    "category": "Serie",
    "difficulty": "Fácil",
    "emojis": "🧇🔟🧠",
    "hints": [
      "Tiene poderes mentales.",
      "Es de Stranger Things.",
      "Adora los waffles."
    ],
    "answers": [
      "eleven",
      "once"
    ]
  },
  {
    "id": 44,
    "character": "Daryl Dixon",
    "category": "Serie",
    "difficulty": "Media",
    "emojis": "🏹🧟‍♂️🦅",
    "hints": [
      "Sobrevive en un mundo zombie.",
      "Usa una ballesta.",
      "Es de The Walking Dead."
    ],
    "answers": [
      "daryl dixon",
      "daryl"
    ]
  },
  {
    "id": 45,
    "character": "Michael Scott",
    "category": "Serie",
    "difficulty": "Fácil",
    "emojis": "📎☕😂",
    "hints": [
      "Trabaja en una oficina.",
      "Es muy torpe y gracioso.",
      "Es de The Office."
    ],
    "answers": [
      "michael scott"
    ]
  },
  {
    "id": 46,
    "character": "Sheldon Cooper",
    "category": "Serie",
    "difficulty": "Fácil",
    "emojis": "🧠📐🚂",
    "hints": [
      "Es extremadamente inteligente.",
      "Ama la física teórica.",
      "Es muy metódico."
    ],
    "answers": [
      "sheldon cooper"
    ]
  },
  {
    "id": 47,
    "character": "Wednesday Addams",
    "category": "Serie",
    "difficulty": "Fácil",
    "emojis": "🖤🕸️🌙",
    "hints": [
      "Le gusta lo macabro.",
      "Pertenece a la familia Addams.",
      "Tiene humor oscuro."
    ],
    "answers": [
      "wednesday addams",
      "merlina addams"
    ]
  },
  {
    "id": 48,
    "character": "Rick Grimes",
    "category": "Serie",
    "difficulty": "Media",
    "emojis": "🚓🧟‍♂️🔫",
    "hints": [
      "Es un líder en un apocalipsis.",
      "Fue policía.",
      "Es de The Walking Dead."
    ],
    "answers": [
      "rick grimes"
    ]
  },
  {
    "id": 49,
    "character": "Dexter Morgan",
    "category": "Serie",
    "difficulty": "Difícil",
    "emojis": "🩸🧤🌃",
    "hints": [
      "Trabaja con sangre.",
      "Oculta una doble vida.",
      "Es un personaje muy oscuro."
    ],
    "answers": [
      "dexter morgan",
      "dexter"
    ]
  },
  {
    "id": 50,
    "character": "Sherlock Holmes",
    "category": "Serie",
    "difficulty": "Fácil",
    "emojis": "🕵️‍♂️🧠🔍",
    "hints": [
      "Es un detective brillante.",
      "Vive en Baker Street.",
      "Su socio es Watson."
    ],
    "answers": [
      "sherlock holmes",
      "sherlock"
    ]
  },
  {
    "id": 51,
    "character": "Phoebe Buffay",
    "category": "Serie",
    "difficulty": "Media",
    "emojis": "🎸🐱☕",
    "hints": [
      "Es parte de Friends.",
      "Toca la guitarra.",
      "Tiene una personalidad excéntrica."
    ],
    "answers": [
      "phoebe buffay",
      "phoebe"
    ]
  },
  {
    "id": 52,
    "character": "Chandler Bing",
    "category": "Serie",
    "difficulty": "Fácil",
    "emojis": "😏📺☕",
    "hints": [
      "Es sarcástico.",
      "Es uno de Friends.",
      "Trabaja en oficina y ama las bromas."
    ],
    "answers": [
      "chandler bing",
      "chandler"
    ]
  },
  {
    "id": 53,
    "character": "Daenerys Targaryen",
    "category": "Serie",
    "difficulty": "Difícil",
    "emojis": "🐉👑🔥",
    "hints": [
      "Tiene dragones.",
      "Pertenece a Game of Thrones.",
      "Busca un trono."
    ],
    "answers": [
      "daenerys targaryen",
      "dany"
    ]
  },
  {
    "id": 54,
    "character": "Saul Goodman",
    "category": "Serie",
    "difficulty": "Difícil",
    "emojis": "⚖️📞💼",
    "hints": [
      "Es un abogado muy llamativo.",
      "Aparece en Breaking Bad.",
      "Su verdadero nombre es Jimmy McGill."
    ],
    "answers": [
      "saul goodman",
      "jimmy mcgill"
    ]
  },
  {
    "id": 55,
    "character": "Homelander",
    "category": "Serie",
    "difficulty": "Difícil",
    "emojis": "🇺🇸✈️⚡",
    "hints": [
      "Es un superhéroe muy oscuro.",
      "Pertenece a The Boys.",
      "Tiene imagen patriótica."
    ],
    "answers": [
      "homelander"
    ]
  },
  {
    "id": 56,
    "character": "Meredith Grey",
    "category": "Serie",
    "difficulty": "Media",
    "emojis": "🏥🩺💉",
    "hints": [
      "Trabaja en un hospital.",
      "Es cirujana.",
      "Es de Grey's Anatomy."
    ],
    "answers": [
      "meredith grey",
      "meredith"
    ]
  },
  {
    "id": 57,
    "character": "Jesse Pinkman",
    "category": "Serie",
    "difficulty": "Media",
    "emojis": "🚗🧪🗣️",
    "hints": [
      "Está ligado a Breaking Bad.",
      "Es socio de Walter White.",
      "Habla con mucha energía."
    ],
    "answers": [
      "jesse pinkman"
    ]
  },
  {
    "id": 58,
    "character": "Rachel Green",
    "category": "Serie",
    "difficulty": "Fácil",
    "emojis": "👜☕👗",
    "hints": [
      "Es de Friends.",
      "Trabaja en moda.",
      "Es muy popular en su grupo."
    ],
    "answers": [
      "rachel green",
      "rachel"
    ]
  },
  {
    "id": 59,
    "character": "Mabel Pines",
    "category": "Serie",
    "difficulty": "Media",
    "emojis": "🧶🌲⭐",
    "hints": [
      "Vive aventuras misteriosas.",
      "Es de Gravity Falls.",
      "Ama los suéteres coloridos."
    ],
    "answers": [
      "mabel pines"
    ]
  },
  {
    "id": 60,
    "character": "Steve Harrington",
    "category": "Serie",
    "difficulty": "Media",
    "emojis": "🏒🧢🧟",
    "hints": [
      "Es de Stranger Things.",
      "Comenzó como un chico popular.",
      "Termina siendo un gran aliado."
    ],
    "answers": [
      "steve harrington",
      "steve"
    ]
  },
  {
    "id": 61,
    "character": "Mario",
    "category": "Videojuego",
    "difficulty": "Fácil",
    "emojis": "🍄⭐👨‍🔧",
    "hints": [
      "Usa gorra roja.",
      "Salta sobre enemigos.",
      "Vive aventuras con Luigi."
    ],
    "answers": [
      "mario"
    ]
  },
  {
    "id": 62,
    "character": "Luigi",
    "category": "Videojuego",
    "difficulty": "Fácil",
    "emojis": "🟢👻🧯",
    "hints": [
      "Es el hermano de Mario.",
      "Tiene un traje verde.",
      "Suele asustarse en mansiones."
    ],
    "answers": [
      "luigi"
    ]
  },
  {
    "id": 63,
    "character": "Link",
    "category": "Videojuego",
    "difficulty": "Fácil",
    "emojis": "🗡️🛡️🍃",
    "hints": [
      "Es un héroe de Hyrule.",
      "Usa una espada y escudo.",
      "Viene de Zelda."
    ],
    "answers": [
      "link"
    ]
  },
  {
    "id": 64,
    "character": "Zelda",
    "category": "Videojuego",
    "difficulty": "Fácil",
    "emojis": "👑🔮🏰",
    "hints": [
      "Protege Hyrule.",
      "A menudo guía a Link.",
      "Es una princesa muy importante."
    ],
    "answers": [
      "zelda",
      "princesa zelda"
    ]
  },
  {
    "id": 65,
    "character": "Kirby",
    "category": "Videojuego",
    "difficulty": "Fácil",
    "emojis": "🌸🍭🩷",
    "hints": [
      "Es redondo y rosa.",
      "Puede copiar habilidades.",
      "Viene de un mundo muy colorido."
    ],
    "answers": [
      "kirby"
    ]
  },
  {
    "id": 66,
    "character": "Pikachu",
    "category": "Videojuego",
    "difficulty": "Fácil",
    "emojis": "⚡🐭💛",
    "hints": [
      "Es eléctrico.",
      "Es la mascota de Pokémon.",
      "Tiene mejillas amarillas."
    ],
    "answers": [
      "pikachu"
    ]
  },
  {
    "id": 67,
    "character": "Sonic",
    "category": "Videojuego",
    "difficulty": "Fácil",
    "emojis": "💙💨💍",
    "hints": [
      "Es muy veloz.",
      "Es azul.",
      "Lucha contra Robotnik."
    ],
    "answers": [
      "sonic"
    ]
  },
  {
    "id": 68,
    "character": "Kratos",
    "category": "Videojuego",
    "difficulty": "Difícil",
    "emojis": "🪓🔥🩸",
    "hints": [
      "Es un guerrero espartano.",
      "Tiene una historia brutal.",
      "Es de God of War."
    ],
    "answers": [
      "kratos"
    ]
  },
  {
    "id": 69,
    "character": "Lara Croft",
    "category": "Videojuego",
    "difficulty": "Media",
    "emojis": "🏹🗺️🪨",
    "hints": [
      "Es una exploradora.",
      "Busca tesoros antiguos.",
      "Es de Tomb Raider."
    ],
    "answers": [
      "lara croft"
    ]
  },
  {
    "id": 70,
    "character": "Master Chief",
    "category": "Videojuego",
    "difficulty": "Difícil",
    "emojis": "🪖🤖🚀",
    "hints": [
      "Es un soldado icónico.",
      "Pertenece a Halo.",
      "Usa una armadura verde."
    ],
    "answers": [
      "master chief"
    ]
  },
  {
    "id": 71,
    "character": "Samus Aran",
    "category": "Videojuego",
    "difficulty": "Difícil",
    "emojis": "🟠🚀🔫",
    "hints": [
      "Es una cazarrecompensas.",
      "Usa una armadura futurista.",
      "Es de Metroid."
    ],
    "answers": [
      "samus aran",
      "samus"
    ]
  },
  {
    "id": 72,
    "character": "Pac-Man",
    "category": "Videojuego",
    "difficulty": "Fácil",
    "emojis": "🟡🔺👻",
    "hints": [
      "Es un círculo amarillo.",
      "Come puntos.",
      "Evita fantasmas."
    ],
    "answers": [
      "pac-man",
      "pacman"
    ]
  },
  {
    "id": 73,
    "character": "Donkey Kong",
    "category": "Videojuego",
    "difficulty": "Media",
    "emojis": "🦍🍌🥁",
    "hints": [
      "Es un gorila muy fuerte.",
      "Ama los plátanos.",
      "Proviene de Nintendo."
    ],
    "answers": [
      "donkey kong",
      "dk"
    ]
  },
  {
    "id": 74,
    "character": "Princess Peach",
    "category": "Videojuego",
    "difficulty": "Fácil",
    "emojis": "👑🍑🌸",
    "hints": [
      "Es una princesa de Nintendo.",
      "Vive en el Reino Champiñón.",
      "A menudo la rescatan."
    ],
    "answers": [
      "princess peach",
      "peach"
    ]
  },
  {
    "id": 75,
    "character": "Cloud Strife",
    "category": "Videojuego",
    "difficulty": "Difícil",
    "emojis": "🗡️🌩️🟦",
    "hints": [
      "Tiene una espada enorme.",
      "Es de Final Fantasy VII.",
      "Su cabello es rubio y puntiagudo."
    ],
    "answers": [
      "cloud strife",
      "cloud"
    ]
  },
  {
    "id": 76,
    "character": "Sephiroth",
    "category": "Videojuego",
    "difficulty": "Difícil",
    "emojis": "🪽🔥🗡️",
    "hints": [
      "Es un villano legendario.",
      "Tiene una espada larguísima.",
      "Pertenece a Final Fantasy VII."
    ],
    "answers": [
      "sephiroth"
    ]
  },
  {
    "id": 77,
    "character": "Geralt of Rivia",
    "category": "Videojuego",
    "difficulty": "Difícil",
    "emojis": "🐺⚔️🧪",
    "hints": [
      "Es un cazador de monstruos.",
      "Es de The Witcher.",
      "Tiene ojos muy particulares."
    ],
    "answers": [
      "geralt of rivia",
      "geralt"
    ]
  },
  {
    "id": 78,
    "character": "Nathan Drake",
    "category": "Videojuego",
    "difficulty": "Media",
    "emojis": "🧗‍♂️🗺️💎",
    "hints": [
      "Es un cazatesoros.",
      "Pertenece a Uncharted.",
      "Tiene aventuras cinematográficas."
    ],
    "answers": [
      "nathan drake",
      "drake"
    ]
  },
  {
    "id": 79,
    "character": "CJ",
    "category": "Videojuego",
    "difficulty": "Media",
    "emojis": "🚗🏙️🎧",
    "hints": [
      "Es de Grand Theft Auto.",
      "Vuelve a Los Santos.",
      "Su nombre completo es Carl Johnson."
    ],
    "answers": [
      "cj",
      "carl johnson"
    ]
  },
  {
    "id": 80,
    "character": "Aloy",
    "category": "Videojuego",
    "difficulty": "Difícil",
    "emojis": "🏹🤖🌄",
    "hints": [
      "Explora un mundo posapocalíptico.",
      "Es de Horizon.",
      "Usa arco y tecnología."
    ],
    "answers": [
      "aloy"
    ]
  },
  {
    "id": 81,
    "character": "Naruto",
    "category": "Anime",
    "difficulty": "Fácil",
    "emojis": "🍥🦊🌀",
    "hints": [
      "Quiere ser Hokage.",
      "Tiene energía naranja.",
      "Es un ninja muy perseverante."
    ],
    "answers": [
      "naruto",
      "naruto uzumaki"
    ]
  },
  {
    "id": 82,
    "character": "Goku",
    "category": "Anime",
    "difficulty": "Fácil",
    "emojis": "🐉☄️🥋",
    "hints": [
      "Es saiyajin.",
      "Ama pelear y comer.",
      "Pertenece a Dragon Ball."
    ],
    "answers": [
      "goku",
      "son goku"
    ]
  },
  {
    "id": 83,
    "character": "Luffy",
    "category": "Anime",
    "difficulty": "Fácil",
    "emojis": "🏴‍☠️🍖☁️",
    "hints": [
      "Quiere ser rey de los piratas.",
      "Su cuerpo es elástico.",
      "Es de One Piece."
    ],
    "answers": [
      "luffy",
      "monkey d luffy"
    ]
  },
  {
    "id": 84,
    "character": "Saitama",
    "category": "Anime",
    "difficulty": "Fácil",
    "emojis": "🥚🥊😐",
    "hints": [
      "Derrota a todos con facilidad.",
      "Es calvo.",
      "Es el héroe de One Punch Man."
    ],
    "answers": [
      "saitama"
    ]
  },
  {
    "id": 85,
    "character": "Ichigo",
    "category": "Anime",
    "difficulty": "Media",
    "emojis": "🧡⚔️👻",
    "hints": [
      "Su arma es una zanpakutō.",
      "Es de Bleach.",
      "Tiene cabello naranja."
    ],
    "answers": [
      "ichigo",
      "ichigo kurosaki"
    ]
  },
  {
    "id": 86,
    "character": "Levi Ackerman",
    "category": "Anime",
    "difficulty": "Difícil",
    "emojis": "🗡️🕊️🏰",
    "hints": [
      "Es un soldado brillante.",
      "Pertenece a Attack on Titan.",
      "Es muy serio y preciso."
    ],
    "answers": [
      "levi ackerman",
      "levi"
    ]
  },
  {
    "id": 87,
    "character": "Mikasa",
    "category": "Anime",
    "difficulty": "Media",
    "emojis": "🧣⚔️🩶",
    "hints": [
      "Es muy fuerte.",
      "Protege a Eren.",
      "Pertenece a Attack on Titan."
    ],
    "answers": [
      "mikasa",
      "mikasa ackerman"
    ]
  },
  {
    "id": 88,
    "character": "Tanjiro",
    "category": "Anime",
    "difficulty": "Fácil",
    "emojis": "🌊🗡️😷",
    "hints": [
      "Es un cazador de demonios.",
      "Tiene una gran empatía.",
      "Pertenece a Demon Slayer."
    ],
    "answers": [
      "tanjiro",
      "tanjiro kamado"
    ]
  },
  {
    "id": 89,
    "character": "Nezuko",
    "category": "Anime",
    "difficulty": "Fácil",
    "emojis": "🎋👹🩷",
    "hints": [
      "Es una demonio muy querida.",
      "Viaja con Tanjiro.",
      "Lleva un accesorio en la boca."
    ],
    "answers": [
      "nezuko",
      "nezuko kamado"
    ]
  },
  {
    "id": 90,
    "character": "Gojo",
    "category": "Anime",
    "difficulty": "Media",
    "emojis": "😎🌀⚪",
    "hints": [
      "Es un hechicero de Jujutsu Kaisen.",
      "Tiene ojos muy llamativos.",
      "Es extremadamente poderoso."
    ],
    "answers": [
      "gojo",
      "satoru gojo"
    ]
  },
  {
    "id": 91,
    "character": "Sailor Moon",
    "category": "Anime",
    "difficulty": "Media",
    "emojis": "🌙✨👗",
    "hints": [
      "Es una heroína mágica.",
      "Protege la luna.",
      "Es un ícono de los 90."
    ],
    "answers": [
      "sailor moon",
      "usagi"
    ]
  },
  {
    "id": 92,
    "character": "Edward Elric",
    "category": "Anime",
    "difficulty": "Difícil",
    "emojis": "⚗️🦾🔁",
    "hints": [
      "Es alquimista.",
      "Es muy pequeño para su edad.",
      "Pertenece a Fullmetal Alchemist."
    ],
    "answers": [
      "edward elric",
      "ed"
    ]
  },
  {
    "id": 93,
    "character": "Light Yagami",
    "category": "Anime",
    "difficulty": "Difícil",
    "emojis": "📓💀🕶️",
    "hints": [
      "Posee una libreta letal.",
      "Es de Death Note.",
      "Tiene una mente estratégica."
    ],
    "answers": [
      "light yagami",
      "light"
    ]
  },
  {
    "id": 94,
    "character": "Eren Yeager",
    "category": "Anime",
    "difficulty": "Difícil",
    "emojis": "🧱⚔️🔥",
    "hints": [
      "Es clave en Attack on Titan.",
      "Tiene una historia dramática.",
      "Empieza soñando con el mundo exterior."
    ],
    "answers": [
      "eren yeager",
      "eren jaeger",
      "eren"
    ]
  },
  {
    "id": 95,
    "character": "Gon Freecss",
    "category": "Anime",
    "difficulty": "Media",
    "emojis": "🎣🌿⚡",
    "hints": [
      "Es un cazador joven.",
      "Pertenece a Hunter x Hunter.",
      "Busca a su padre."
    ],
    "answers": [
      "gon freecss",
      "gon"
    ]
  },
  {
    "id": 96,
    "character": "Killua",
    "category": "Anime",
    "difficulty": "Media",
    "emojis": "⚡🍬🗡️",
    "hints": [
      "Es un asesino de una familia famosa.",
      "Es amigo de Gon.",
      "Tiene cabello blanco."
    ],
    "answers": [
      "killua",
      "killua zoldyck"
    ]
  },
  {
    "id": 97,
    "character": "Deku",
    "category": "Anime",
    "difficulty": "Fácil",
    "emojis": "💚📘⚡",
    "hints": [
      "Quiere ser el héroe número uno.",
      "Pertenece a My Hero Academia.",
      "Comienza sin poderes pero hereda uno muy especial."
    ],
    "answers": [
      "deku",
      "izuku midoriya"
    ]
  },
  {
    "id": 98,
    "character": "Bakugo",
    "category": "Anime",
    "difficulty": "Media",
    "emojis": "💥🔥😤",
    "hints": [
      "Explota de energía y temperamento.",
      "Pertenece a My Hero Academia.",
      "Es muy competitivo."
    ],
    "answers": [
      "bakugo",
      "katsuki bakugo"
    ]
  },
  {
    "id": 99,
    "character": "Jotaro Kujo",
    "category": "Anime",
    "difficulty": "Difícil",
    "emojis": "🧢⭐🧿",
    "hints": [
      "Tiene un stand muy famoso.",
      "Pertenece a JoJo's Bizarre Adventure.",
      "Es serio y tranquilo."
    ],
    "answers": [
      "jotaro kujo",
      "jotaro"
    ]
  },
  {
    "id": 100,
    "character": "Roronoa Zoro",
    "category": "Anime",
    "difficulty": "Media",
    "emojis": "🗡️🟢👁️",
    "hints": [
      "Usa tres espadas.",
      "Es de One Piece.",
      "Quiere convertirse en el mejor espadachín."
    ],
    "answers": [
      "roronoa zoro",
      "zoro"
    ]
  }
];

window.CHARACTER_DB = CHARACTER_DB;
