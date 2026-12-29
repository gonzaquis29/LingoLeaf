// Lecturas originales de nivel inicial añadidas con migration_v9. Mismo formato que fr.mjs y zh.mjs.
export const fr = [
  {
    title: 'Le chat du boulanger', level: 'A1',
    content: `Dans ma rue, il y a une boulangerie. Le boulanger s'appelle Paul. Il a un gros chat orange, Croissant. Croissant dort devant la porte toute la journée. Les enfants l'adorent. Ils disent « Bonjour, Croissant ! » et le chat ouvre un œil. Aujourd'hui, le chat n'est pas devant la porte. Paul est inquiet. Il cherche dans la rue, dans le parc et sous les voitures. Il ne trouve rien. À midi, une dame arrive avec une boîte. Dans la boîte, il y a Croissant et trois petits chats. Paul rit : « Croissant est une fille ! »`,
    q: [
      ['¿Dónde duerme el gato?', ['En el parque', 'Delante de la puerta', 'Debajo de un auto'], 1],
      ['¿Por qué está preocupado Paul?', ['El gato no está', 'No tiene pan', 'La tienda está cerrada'], 0],
      ['¿Qué descubre al final?', ['El gato está enfermo', 'El gato es de la señora', 'Croissant es hembra'], 2],
    ],
    g: [
      ["le chat n'est pas devant la porte", 'La negación', 'Ne va delante del verbo y pas detrás. Ante vocal, ne se vuelve n\'.', '«No es grande» es…', ["Il n'est pas grand", 'Il est ne pas grand', "Il pas n'est grand"], 0],
      ['sous les voitures', 'Preposiciones de lugar', 'Devant (delante de), dans (dentro de) y sous (debajo de) van directamente antes del nombre, sin de.', '«Debajo de la mesa» es…', ['sous de la table', 'sous la table', 'dans la table'], 1],
    ],
  },
  {
    title: 'Une matinée au marché', level: 'A1',
    content: `Le dimanche, je vais au marché avec ma grand-mère. Nous partons à neuf heures. Elle prend un grand sac et une liste. D'abord, nous achetons des légumes : des carottes, des tomates et une salade. Ensuite, ma grand-mère choisit un poisson. Elle regarde ses yeux : « Il est frais ! » Moi, je préfère le vendeur de fromages, parce qu'il me donne toujours un petit morceau. Je dis : « C'est délicieux, merci ! » Ma grand-mère achète du fromage et des fleurs. À la fin, le sac est très lourd. C'est moi qui le porte. Mais à midi, nous mangeons bien.`,
    q: [
      ['¿Qué día van al mercado?', ['El sábado', 'El lunes', 'El domingo'], 2],
      ['¿Por qué le gusta el vendedor de quesos?', ['Le regala un trocito', 'Es su tío', 'Vende barato'], 0],
      ['¿Quién lleva la bolsa?', ['La abuela', 'El narrador', 'El vendedor'], 1],
    ],
    g: [
      ['nous achetons des légumes', 'El plural des', 'Des es el plural de un y une. En español muchas veces no se traduce: des tomates, «tomates».', 'El plural de «une fleur» es…', ['les fleur', 'des fleurs', 'une fleurs'], 1],
      ["je vais au marché", 'À + le = au', 'À se une con le y forma au; con les forma aux. Con la y l\' no cambia: à la gare, à l\'école.', 'Completa: Je vais ___ cinéma.', ['à le', 'à la', 'au'], 2],
    ],
  },
  {
    title: 'La clé perdue', level: 'A1',
    content: `Il est dix-huit heures. Marie est devant sa porte, mais elle n'a pas sa clé. Elle cherche dans son sac : un livre, un stylo, des lunettes, une pomme. Pas de clé. Elle téléphone à son mari. « Où es-tu ? » « Je suis au travail. Je rentre à vingt heures. » Marie est fatiguée et elle a froid. Son voisin, monsieur Roy, ouvre sa porte. « Vous voulez un thé ? » Marie dit oui. Ils parlent de musique et de voyages. À vingt heures, son mari arrive. « Pauvre Marie ! » Marie sourit : « Non, j'ai passé une très bonne soirée. Et regarde : la clé est dans mon manteau ! »`,
    q: [
      ['¿Qué busca Marie?', ['Sus lentes', 'Su llave', 'Su teléfono'], 1],
      ['¿Quién la ayuda?', ['Un vecino', 'Su hermana', 'Un policía'], 0],
      ['¿Dónde estaba la llave?', ['En el bolso', 'En casa del vecino', 'En su abrigo'], 2],
    ],
    g: [
      ['elle a froid', 'Tener frío', 'Froid, chaud, faim, soif y peur se dicen con avoir: j\'ai froid, elle a faim.', '«Tengo hambre» es…', ['Je suis faim', "J'ai faim", 'Je fais faim'], 1],
      ['dans son sac', 'Son, sa, ses', 'El posesivo concuerda con la cosa, no con la persona: son sac, sa clé, ses lunettes.', 'Completa: Marie cherche ___ clé.', ['son', 'ses', 'sa'], 2],
    ],
  },
  {
    title: 'Le vélo bleu', level: 'A2',
    content: `Quand j'avais dix ans, je voulais un vélo bleu. Il coûtait trop cher pour mes parents. Alors, j'ai décidé de travailler. Tous les samedis, je lavais les voitures des voisins. Je gagnais deux euros par voiture. Mon frère riait : « Tu vas finir dans dix ans ! » Au bout de six mois, j'avais presque assez d'argent. Un matin, je suis allé au magasin, mais le vélo n'était plus là. Quelqu'un l'avait acheté la veille. Je suis rentré très triste. Dans le jardin, sous un drap, il y avait quelque chose. C'était le vélo bleu. Mon frère l'avait payé avec ses économies. « Avec ton argent, a-t-il dit, tu peux m'offrir une glace. »`,
    q: [
      ['¿Cómo ganaba dinero?', ['Vendía helados', 'Lavaba autos', 'Cuidaba niños'], 1],
      ['¿Qué pasó cuando fue a la tienda?', ['La bicicleta ya no estaba', 'Era más cara', 'Estaba cerrada'], 0],
      ['¿Quién compró la bicicleta?', ['Un vecino', 'Sus padres', 'Su hermano'], 2],
    ],
    g: [
      ['je lavais les voitures', 'Imparfait para costumbres', 'Lo que se hacía muchas veces va en imparfait. La señal suele ser tous les samedis, souvent o toujours.', '¿Cuál es una costumbre?', ['Je suis allé au magasin', 'Je jouais au foot le lundi', "J'ai vu Paul"], 1],
      ["le vélo n'était plus là", 'Ne… plus', 'Ne… plus significa «ya no». Plus ocupa el lugar de pas.', '«Ya no trabaja» es…', ['Il ne travaille plus', 'Il travaille plus pas', 'Il ne plus travaille'], 0],
    ],
  },
  {
    title: 'Trois jours sans téléphone', level: 'A2',
    content: `La semaine dernière, mon téléphone est tombé dans l'eau. Le réparateur m'a dit : « Il sera prêt dans trois jours. » Le premier jour, j'ai cherché mon téléphone dans ma poche au moins cinquante fois. Je ne savais pas l'heure et je ne connaissais aucun numéro par cœur. Le deuxième jour, je me suis perdue en ville. J'ai demandé mon chemin à un vieux monsieur, qui m'a accompagnée jusqu'à la place. Nous avons parlé de son enfance dans le quartier. Le troisième jour, j'ai lu un livre entier dans le train. Quand j'ai récupéré mon téléphone, il y avait deux cents messages. Un seul était important : ma mère m'invitait à déjeuner.`,
    q: [
      ['¿Qué le pasó al teléfono?', ['Se cayó al agua', 'Se lo robaron', 'Lo olvidó en el tren'], 0],
      ['¿Quién la acompañó hasta la plaza?', ['Su madre', 'Un señor mayor', 'El reparador'], 1],
      ['¿Cuántos mensajes eran importantes?', ['Doscientos', 'Ninguno', 'Uno'], 2],
    ],
    g: [
      ['je me suis perdue', 'Pronominales en pasado', 'Usan être y el participio concuerda con el sujeto: elle s\'est perdue, ils se sont perdus.', 'Completa: Elle s\'___ levée tôt.', ['a', 'est', 'ai'], 1],
      ["qui m'a accompagnée", 'El relativo qui', 'Qui reemplaza al sujeto y le sigue un verbo: un monsieur qui parle.', 'Completa: une amie ___ habite ici', ['que', 'où', 'qui'], 2],
    ],
  },
  {
    title: 'Le jardin de la gare', level: 'A2',
    content: `Il y a cinq ans, la petite gare de Sauve était triste. Les trains passaient encore, mais il n'y avait plus d'employés. Les murs étaient sales et les gens attendaient sans se parler. Un jour, Odile, une ancienne infirmière, a planté trois rosiers près du quai. La semaine suivante, un voyageur a apporté des tulipes. Puis des élèves ont peint un banc en jaune. Aujourd'hui, la gare a le plus beau jardin de la région. Chaque voyageur peut arroser une plante en attendant son train. Il y a même des touristes qui descendent seulement pour prendre une photo. Odile dit : « Le train a toujours dix minutes de retard. C'est parfait pour les fleurs. »`,
    q: [
      ['¿Quién empezó el jardín?', ['Una antigua enfermera', 'Un viajero', 'Los alumnos'], 0],
      ['¿Qué hicieron los alumnos?', ['Regaron las rosas', 'Limpiaron los muros', 'Pintaron un banco'], 2],
      ['¿Por qué dice Odile que el retraso es perfecto?', ['Llegan más turistas', 'Da tiempo de regar', 'Hay menos trenes'], 1],
    ],
    g: [
      ['le plus beau jardin', 'El superlativo', 'Le, la o les + plus + adjetivo + de: le plus beau jardin de la région.', '«La ciudad más grande del país» es…', ['la plus grande ville du pays', 'la ville plus grande que pays', 'plus la grande ville du pays'], 0],
      ['Il y a cinq ans', 'Il y a para el pasado', 'Con una duración, il y a significa «hace» y sitúa algo en el pasado: il y a deux jours.', '«Hace una semana» es…', ['depuis une semaine passé', 'une semaine a', 'il y a une semaine'], 2],
    ],
  },
]

export const zh = [
  {
    title: '小狗去哪儿了', level: 'A1',
    content: `小红有一只小狗，叫豆豆。豆豆很小，也很可爱。今天早上，小红去学校，豆豆在家睡觉。下午四点，小红回家。豆豆不在家！小红看了桌子下面，没有。她看了椅子后面，也没有。妈妈说：“你的书包呢？”小红看书包，书包在动。豆豆在书包里睡觉呢！小红笑了。妈妈也笑了。`,
    q: [
      ['¿Quién es Doudou?', ['Un gato', 'Un perrito', 'Un compañero'], 1],
      ['¿A qué hora vuelve Xiaohong?', ['A las cuatro', 'A las ocho', 'A mediodía'], 0],
      ['¿Dónde estaba Doudou?', ['Debajo de la mesa', 'En la escuela', 'En la mochila'], 2],
    ],
    g: [
      ['一只小狗', 'El clasificador 只', '只 se usa con la mayoría de los animales: 一只猫, 两只狗.', '«Tres gatos» es…', ['三猫', '三只猫', '三本猫'], 1],
      ['豆豆不在家', '不在', 'Para decir que alguien no está en un lugar se usa 不在 + lugar.', '«Él no está en la escuela» es…', ['他不在学校', '他没学校', '他在不学校'], 0],
    ],
  },
  {
    title: '在水果店', level: 'A1',
    content: `星期天，我和爸爸去水果店。水果店不大，可是水果很多。爸爸问：“苹果多少钱一斤？”老板说：“五块。”爸爸说：“太贵了！四块，好吗？”老板说：“好，四块五。”爸爸买了三斤苹果。我想吃西瓜。老板给我一块西瓜，说：“你吃吃看，很甜。”真的很甜！爸爸又买了一个大西瓜。我们坐出租车回家，因为西瓜太重了。`,
    q: [
      ['¿Cuándo van a la frutería?', ['El domingo', 'El lunes', 'El sábado'], 0],
      ['¿Cuánto pagan por medio kilo de manzanas?', ['4 yuanes', '5 yuanes', '4,5 yuanes'], 2],
      ['¿Por qué vuelven en taxi?', ['Está lloviendo', 'La sandía pesa mucho', 'La tienda está lejos'], 1],
    ],
    g: [
      ['太贵了', '太…了', '太 + adjetivo + 了 significa «demasiado».', '«Demasiado grande» es…', ['太大了', '大太了', '了太大'], 0],
      ['苹果多少钱一斤', 'Preguntar el precio', '多少钱 va seguido de la unidad: 多少钱一斤, «¿cuánto el medio kilo?».', '¿Cómo preguntas el precio?', ['什么钱？', '几点钱？', '多少钱？'], 2],
    ],
  },
  {
    title: '下雨天', level: 'A1',
    content: `今天下雨了。我没有雨伞。我在学校门口等，等了十分钟，雨还很大。我的同学小华来了。她有一把大雨伞。她说：“我们一起走吧。”我很高兴。我们一起走，一起说话。小华的家很近，我的家很远。到了她家，她说：“雨伞给你，明天还我。”我说：“谢谢你！”回家以后，我给小华打电话：“我到家了。明天我请你喝茶！”`,
    q: [
      ['¿Qué problema tenía el narrador?', ['No tenía paraguas', 'Perdió el autobús', 'Estaba enfermo'], 0],
      ['¿Quién vive más cerca?', ['El narrador', 'Xiaohua', 'Los dos igual'], 1],
      ['¿A qué invita el narrador?', ['A comer', 'Al cine', 'A tomar té'], 2],
    ],
    g: [
      ['我们一起走吧', '吧 para proponer', '吧 al final propone algo con suavidad: 我们走吧, «vámonos».', '«Comamos juntos» es…', ['我们一起吃吗', '我们一起吃吧', '一起我们吧吃'], 1],
      ['等了十分钟', 'Duración con 了', 'Verbo + 了 + tiempo indica cuánto duró: 等了十分钟.', '«Estudié una hora» es…', ['我学习了一个小时', '我一个小时了学习', '我了学习一个小时'], 0],
    ],
  },
  {
    title: '爷爷学用手机', level: 'A2',
    content: `爷爷今年七十岁了。上个月，爸爸送给他一个新手机。爷爷说：“太难了，我不会用。”我决定教他。第一天，我教他打电话。第二天，我教他发照片。爷爷学得很慢，可是他每天都练习。他把重要的事写在一个小本子上：先按这里，再按那里。上个星期我去外地上学，晚上收到一张照片。照片上是爷爷做的鱼，下面写着：“你不在家，鱼我自己吃了。”现在爷爷每天给我发很多照片，比我的朋友发得还多。`,
    q: [
      ['¿Quién le regaló el teléfono?', ['El nieto', 'El padre del narrador', 'Un amigo'], 1],
      ['¿Dónde anota las cosas importantes?', ['En un cuadernito', 'En el teléfono', 'En una carta'], 0],
      ['¿Qué había en la primera foto?', ['El abuelo', 'La casa', 'Un pescado'], 2],
    ],
    g: [
      ['爷爷学得很慢', 'Verbo + 得', '得 une el verbo con cómo se hace la acción: 学得很慢, 说得很好.', '«Corre rápido» es…', ['他跑得很快', '他得跑很快', '他很快得跑'], 0],
      ['比我的朋友发得还多', '比 con 还', 'A 比 B + 还 + adjetivo: «todavía más que B».', '«Él es aún más alto que yo» es…', ['他还高我', '他比我还高', '他比还我高'], 1],
    ],
  },
  {
    title: '最好吃的面条', level: 'A2',
    content: `我家旁边有一个很小的面馆，只有四张桌子。老板姓陈，他每天早上五点就开始做面条。有一天，电视上说这家店的面条是全城最好吃的。第二天，门口来了一百多个人。大家等了两个小时，有的人很生气。陈老板累极了，面条也没有以前好吃了。一个星期以后，他在门上写了几个字：“每天只卖八十碗。”很多人不高兴，可是我很高兴。现在面条又跟以前一样好吃了，陈老板也有时间跟客人聊天儿了。`,
    q: [
      ['¿Cuántas mesas tiene el local?', ['Cuatro', 'Ocho', 'Cien'], 0],
      ['¿Qué pasó después de salir en televisión?', ['Cerró', 'Subió los precios', 'Llegó muchísima gente'], 2],
      ['¿Qué decidió el señor Chen?', ['Abrir otro local', 'Vender solo 80 tazones al día', 'Contratar a dos personas'], 1],
    ],
    g: [
      ['五点就开始做面条', '就: antes de lo esperado', '就 después de una hora indica que es temprano o rápido. Lo contrario es 才.', '«Ya a las seis se levanta» es…', ['他六点就起床', '他六点才起床', '他就六点起床了吗'], 0],
      ['跟以前一样好吃', '跟…一样', 'A 跟 B 一样 + adjetivo: «igual de… que».', '«Igual de alto que su padre» es…', ['比爸爸一样高', '一样爸爸高', '跟爸爸一样高'], 2],
    ],
  },
]
