// Lecturas originales escritas para LingoLeaf. q: [pregunta, opciones, índice correcto]
// g: [fragmento de la frase, título, explicación, pregunta, opciones, índice correcto]
export default [
  {
    title: 'La journée de Léa', level: 'A1',
    content: `Léa habite à Lyon. Elle a vingt ans et elle est étudiante. Le matin, elle se lève à sept heures. Elle boit un café et elle mange une tartine avec de la confiture. Puis elle prend le bus pour aller à l'université. À midi, elle déjeune avec ses amis. L'après-midi, elle travaille à la bibliothèque. Le soir, elle rentre chez elle et elle prépare le dîner. Après le repas, elle lit un peu. Elle se couche à onze heures.`,
    q: [
      ['¿A qué hora se levanta Léa?', ['A las seis', 'A las siete', 'A las once'], 1],
      ['¿Cómo va a la universidad?', ['En autobús', 'En bicicleta', 'Caminando'], 0],
      ['¿Qué hace por la tarde?', ['Prepara la comida', 'Sale a correr', 'Estudia en la biblioteca'], 2],
    ],
    g: [
      ['elle se lève', 'Verbos pronominales', 'Verbos como se lever o se coucher llevan un pronombre que concuerda con el sujeto: je me lève, tu te lèves, elle se lève.', '¿Cómo se dice «me acuesto»?', ['Je couche', 'Je me couche', 'Je se couche'], 1],
      ['de la confiture', 'El artículo partitivo', 'Para una cantidad no contada se usa du, de la o de l\': de la confiture, du pain, de l\'eau.', 'Completa: Elle boit ___ eau.', ['de la', 'du', 'de l\''], 2],
    ],
  },
  {
    title: 'Mon petit appartement', level: 'A1',
    content: `J'habite dans un petit appartement au troisième étage. Il y a une chambre, une cuisine et une salle de bains. Dans ma chambre, il y a un lit, une table et une grande fenêtre. Sur la table, il y a mon ordinateur et des livres. La cuisine est petite, mais elle est claire. J'aime préparer des soupes. Mon chat s'appelle Moustache. Il dort souvent sur le canapé. Je suis très content ici.`,
    q: [
      ['¿En qué piso está el departamento?', ['En el primero', 'En el segundo', 'En el tercero'], 2],
      ['¿Qué hay sobre la mesa?', ['Una computadora y libros', 'Un gato y un plato', 'Una lámpara y flores'], 0],
      ['¿Dónde suele dormir el gato?', ['En la cama', 'En el sofá', 'En la cocina'], 1],
    ],
    g: [
      ['Il y a une chambre', 'Il y a', 'Il y a significa «hay» y no cambia en plural: il y a un lit, il y a des livres.', 'Completa: ___ deux chats.', ['Il y a', 'Il y ont', 'Ils sont'], 0],
      ['elle est claire', 'Concordancia del adjetivo', 'El adjetivo concuerda con el sustantivo. En femenino suele añadir -e: petit → petite, clair → claire.', 'Una ventana grande es…', ['une grand fenêtre', 'une grande fenêtre', 'un grande fenêtre'], 1],
    ],
  },
  {
    title: 'Un week-end à la mer', level: 'A2',
    content: `Le week-end dernier, je suis allé à la mer avec ma sœur. Nous avons pris le train très tôt le samedi matin. Le voyage a duré trois heures. Quand nous sommes arrivés, il faisait beau, mais il y avait beaucoup de vent. Nous avons marché sur la plage et nous avons ramassé des coquillages. À midi, nous avons mangé du poisson dans un petit restaurant près du port. L'après-midi, ma sœur s'est baignée. Moi, je n'ai pas voulu, parce que l'eau était trop froide. Le dimanche soir, nous sommes rentrés fatigués mais heureux.`,
    q: [
      ['¿Con quién fue a la playa?', ['Con su hermana', 'Con un amigo', 'Con sus padres'], 0],
      ['¿Por qué no se bañó?', ['Porque había mucha gente', 'Porque el agua estaba fría', 'Porque olvidó su ropa'], 1],
      ['¿Cuánto duró el viaje en tren?', ['Una hora', 'Dos horas', 'Tres horas'], 2],
    ],
    g: [
      ['je suis allé à la mer', 'Passé composé con être', 'Los verbos de movimiento como aller, arriver o rentrer usan être, y el participio concuerda: elle est allée, nous sommes rentrés.', 'Completa: Elle ___ arrivée.', ['a', 'est', 'ai'], 1],
      ['il faisait beau', 'El imparfait para describir', 'El passé composé cuenta lo que pasó; el imparfait describe cómo estaban las cosas: il faisait beau, l\'eau était froide.', '¿Cuál describe una situación?', ['Il faisait froid', 'Nous avons mangé', 'Je suis parti'], 0],
    ],
  },
  {
    title: 'Le nouveau voisin', level: 'A2',
    content: `Depuis un mois, j'ai un nouveau voisin. Il s'appelle Karim et il est boulanger. Comme il commence à travailler à quatre heures du matin, il se couche très tôt. Au début, je ne le voyais jamais. Un jour, il a frappé à ma porte avec un grand pain encore chaud. Il m'a demandé si je pouvais arroser ses plantes pendant ses vacances. J'ai accepté avec plaisir. Quand il est revenu, il m'a invité à dîner. Il m'a appris à faire une pâte à pizza. Maintenant, nous cuisinons ensemble presque tous les dimanches.`,
    q: [
      ['¿En qué trabaja Karim?', ['Es cocinero', 'Es panadero', 'Es jardinero'], 1],
      ['¿Qué favor le pidió al narrador?', ['Cuidar a su gato', 'Guardar sus llaves', 'Regar sus plantas'], 2],
      ['¿Qué hacen ahora los domingos?', ['Cocinan juntos', 'Salen a caminar', 'Ven una película'], 0],
    ],
    g: [
      ['je ne le voyais jamais', 'Pronombres de objeto directo', 'Le, la y les van antes del verbo: je le vois. En negación: je ne le vois jamais.', '«No la conozco» es…', ['Je ne connais la', 'Je ne la connais pas', 'Je la ne connais pas'], 1],
      ['Il m\'a demandé si', 'Preguntas indirectas con si', 'Para contar una pregunta de sí o no se usa si: il m\'a demandé si je pouvais venir.', 'Completa: Elle demande ___ tu viens.', ['si', 'que', 'est-ce'], 0],
    ],
  },
  {
    title: 'Apprendre à ralentir', level: 'B1',
    content: `Pendant des années, Claire a couru du matin au soir. Elle répondait à ses messages en mangeant et elle regardait son téléphone avant même de sortir du lit. Elle croyait que c'était la seule façon d'être efficace. Un soir, elle s'est rendu compte qu'elle ne se souvenait plus de ce qu'elle avait fait pendant la journée. Elle a alors décidé de changer une petite chose : marcher jusqu'à son bureau sans écouter quoi que ce soit. Les premiers jours, le silence la mettait mal à l'aise. Puis elle a commencé à remarquer les odeurs de la boulangerie, les conversations des commerçants et la couleur du ciel. Elle n'est pas devenue une autre personne, mais elle dort mieux et elle se fâche moins. Si on lui demande son secret, elle répond qu'il faudrait que chacun trouve le sien.`,
    q: [
      ['¿De qué se dio cuenta Claire una noche?', ['De que no recordaba su día', 'De que había perdido el teléfono', 'De que llegaba siempre tarde'], 0],
      ['¿Qué cambio decidió hacer?', ['Dejar su trabajo en la oficina', 'Caminar al trabajo sin escuchar nada', 'Acostarse antes de las diez'], 1],
      ['¿Qué efecto tuvo el cambio?', ['Ahora es una persona distinta', 'Trabaja muchas más horas', 'Duerme mejor y se enoja menos'], 2],
    ],
    g: [
      ['en mangeant', 'El gérondif', 'En + participio presente indica que dos acciones ocurren a la vez: elle répondait en mangeant.', '«Canta mientras cocina» es…', ['Il chante en cuisinant', 'Il chante à cuisiner', 'Il chante pour cuisiné'], 0],
      ['il faudrait que chacun trouve', 'Subjuntivo tras il faut que', 'Después de il faut que o il faudrait que se usa el subjuntivo: il faut que tu viennes, que chacun trouve.', 'Completa: Il faut que tu ___.', ['viens', 'viennes', 'venir'], 1],
    ],
  },
  {
    title: 'La bibliothèque des objets', level: 'B2',
    content: `Dans un quartier de Nantes, une association prête des objets comme une bibliothèque prête des livres. Perceuses, tentes, machines à coudre ou appareils à raclette : les habitants empruntent ce dont ils ont besoin et le rapportent quelques jours plus tard. L'idée part d'un constat simple. Une perceuse ne sert, dit-on, que quelques minutes au cours de sa vie, alors que sa fabrication exige des métaux et de l'énergie. Pourtant, convaincre les gens de renoncer à posséder n'a pas été facile. Certains craignaient que le matériel soit abîmé, d'autres qu'il ne soit jamais disponible au bon moment. Les bénévoles ont donc mis en place une caution modeste et un système de réservation. Au bout de deux ans, les pannes restent rares et, surtout, des voisins qui ne se parlaient pas échangent désormais des conseils de bricolage. Le succès demeure fragile, car l'association dépend de subventions qui pourraient disparaître.`,
    q: [
      ['¿Qué presta la asociación?', ['Objetos de uso ocasional', 'Libros antiguos y revistas', 'Dinero para reformas'], 0],
      ['¿Qué temían algunas personas?', ['Que el precio subiera cada año', 'Que las cosas se dañaran o no hubiera', 'Que hubiera que hacer cursos'], 1],
      ['¿Por qué el éxito es frágil?', ['Porque los vecinos no se hablan', 'Porque las máquinas se rompen mucho', 'Porque depende de subvenciones'], 2],
    ],
    g: [
      ['ce dont ils ont besoin', 'Ce dont', 'Ce dont reemplaza a algo introducido por de: avoir besoin de → ce dont j\'ai besoin.', 'Completa: Voilà ___ je rêve.', ['ce que', 'ce dont', 'ce qui'], 1],
      ['craignaient que le matériel soit abîmé', 'Subjuntivo tras un temor', 'Craindre que, avoir peur que y expresiones de emoción piden subjuntivo: je crains que ce soit trop tard.', 'Completa: J\'ai peur qu\'il ___ parti.', ['est', 'sera', 'soit'], 2],
    ],
  },
]
