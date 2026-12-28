export default [
  {
    title: '我的一天', level: 'A1',
    content: `我叫王明，我是学生。我每天早上七点起床。起床以后，我喝一杯牛奶，吃两个包子。八点我去学校。我喜欢我的老师和同学。中午我在学校吃饭。下午四点我回家。晚上我看书，也看一点儿电视。我十点睡觉。`,
    q: [
      ['¿A qué hora se levanta Wang Ming?', ['A las seis', 'A las siete', 'A las ocho'], 1],
      ['¿Qué desayuna?', ['Leche y baozi', 'Arroz y té', 'Pan y huevo'], 0],
      ['¿Dónde almuerza?', ['En su casa', 'En un parque', 'En la escuela'], 2],
    ],
    g: [
      ['我每天早上七点起床', 'La hora va antes del verbo', 'En chino el momento se dice antes de la acción: 我七点起床 (yo a las siete me levanto).', '¿Cuál es correcta?', ['我睡觉十点', '我十点睡觉', '睡觉我十点'], 1],
      ['吃两个包子', 'Clasificadores', 'Entre el número y el sustantivo va un clasificador. 个 es el general; 杯 se usa para vasos y tazas. Ante un clasificador, «dos» es 两.', '«Dos personas» es…', ['二人个', '两个人', '两人个'], 1],
    ],
  },
  {
    title: '我的房间', level: 'A1',
    content: `这是我的房间。房间不大，可是很干净。房间里有一张床、一张桌子和两把椅子。桌子上有我的电脑和几本书。床旁边有一个小书架。窗户外面有一棵大树。我的猫很喜欢坐在窗户旁边看鸟。我也很喜欢我的房间。`,
    q: [
      ['¿Cómo es la habitación?', ['Grande y oscura', 'Pequeña y limpia', 'Nueva y ruidosa'], 1],
      ['¿Qué hay sobre la mesa?', ['Un gato y un vaso', 'Ropa y zapatos', 'Computadora y libros'], 2],
      ['¿Qué le gusta hacer al gato?', ['Mirar pájaros', 'Dormir en la cama', 'Jugar en el árbol'], 0],
    ],
    g: [
      ['房间里有一张床', 'Lugar + 有 + cosa', 'Para decir que en un sitio hay algo, se pone primero el lugar y luego 有: 桌子上有书.', '«En la escuela hay un árbol» es…', ['学校里有一棵树', '有学校里一棵树', '一棵树有学校里'], 0],
      ['房间不大', 'Adjetivos sin 是', 'Los adjetivos no usan 是: 房间很大. Para negar se usa 不: 房间不大.', '¿Cómo se dice «el libro es pequeño»?', ['书是小', '书很小', '书是很小的吗'], 1],
    ],
  },
  {
    title: '周末去爬山', level: 'A2',
    content: `上个星期六，天气很好，我和朋友们一起去爬山。我们早上八点在车站见面，然后坐公共汽车去山下。山不太高，但是路有一点儿难走。我们走了两个小时才到山顶。山顶上的风景漂亮极了，可以看见整个城市。我们在那儿吃了面包和水果，还照了很多照片。下山的时候，忽然下雨了。我们都没带伞，衣服全湿了。虽然很累，可是大家都很开心。`,
    q: [
      ['¿Cómo fueron hasta la montaña?', ['En autobús', 'En bicicleta', 'En coche'], 0],
      ['¿Cuánto tardaron en llegar a la cima?', ['Una hora', 'Dos horas', 'Ocho horas'], 1],
      ['¿Qué pasó al bajar?', ['Se perdieron', 'Se hizo de noche', 'Empezó a llover'], 2],
    ],
    g: [
      ['走了两个小时才到山顶', '才: más tarde de lo esperado', '才 indica que algo costó o tardó más: 两个小时才到. Lo contrario es 就, que indica pronto o fácil.', '«Llegó recién a las diez» es…', ['他十点就到了', '他十点才到', '他才到十点了'], 1],
      ['虽然很累', '虽然…可是…', '«Aunque…, …». En chino se usan las dos partes: 虽然很累，可是很开心.', 'Completa: 虽然下雨，___我们还是去了。', ['所以', '因为', '可是'], 2],
    ],
  },
  {
    title: '学做饺子', level: 'A2',
    content: `春节快到了，妈妈教我做饺子。先把面和好，然后把肉和白菜切得很小，放在一起。接着要做饺子皮。妈妈做得又快又好，我做的皮有的太厚，有的太薄。包饺子的时候，我的饺子一个一个都站不起来。爸爸看了哈哈大笑。妈妈说没关系，多练几次就会了。吃饭的时候，我觉得自己包的饺子最好吃。`,
    q: [
      ['¿Para qué fiesta preparan jiaozi?', ['El Año Nuevo chino', 'El cumpleaños de la madre', 'La fiesta del colegio'], 0],
      ['¿Qué problema tuvo con la masa?', ['Se le acabó la harina', 'Unas quedaban gruesas y otras finas', 'Le quedó demasiado salada'], 1],
      ['¿Qué le dijo su madre?', ['Que era mejor comprarlos', 'Que dejara trabajar al padre', 'Que con práctica aprendería'], 2],
    ],
    g: [
      ['把肉和白菜切得很小', 'La construcción 把', '把 adelanta el objeto para decir qué se le hace y con qué resultado: 把书放在桌子上.', '«Pon la taza en la mesa» es…', ['把杯子放在桌子上', '放把杯子在桌子上', '杯子把放桌子上'], 0],
      ['做得又快又好', 'Verbo + 得 + cómo', '得 une el verbo con la forma en que se hace: 做得很好. 又…又… suma dos cualidades.', 'Completa: 他跑___很快。', ['的', '得', '地'], 1],
    ],
  },
  {
    title: '一个人旅行', level: 'B1',
    content: `去年夏天，我第一次一个人去旅行。出发以前，父母很担心，怕我迷路，也怕我遇到麻烦。其实我自己也有点儿紧张。到了那个小城市以后，我发现手机没电了，连旅馆在哪儿都不知道。我只好向路边一位卖水果的阿姨问路。她不但告诉我怎么走，还送给我两个桃子。后来几天，我常常跟不认识的人聊天儿，听他们讲当地的故事。如果跟朋友一起去，我大概不会有这么多机会。回家以后，妈妈说我好像长大了。我觉得一个人旅行最大的收获，不是看了多少风景，而是相信自己能解决问题。`,
    q: [
      ['¿Qué les preocupaba a sus padres?', ['Que se perdiera o tuviera problemas', 'Que gastara todo su dinero', 'Que no quisiera volver a casa'], 0],
      ['¿Qué le pasó al llegar?', ['Perdió la maleta', 'Se quedó sin batería', 'El hotel estaba lleno'], 1],
      ['¿Cuál fue lo más valioso del viaje?', ['Los paisajes que vio', 'Las frutas que probó', 'Confiar en sí mismo'], 2],
    ],
    g: [
      ['连旅馆在哪儿都不知道', '连…都…', '«Ni siquiera» o «hasta»: 连他都知道 (hasta él lo sabe).', 'Completa: 他忙得___饭都没吃。', ['把', '连', '被'], 1],
      ['不是看了多少风景，而是', '不是…而是…', 'Sirve para corregir una idea: «no es X, sino Y».', '«No es caro, sino lejano» es…', ['不是贵，而是远', '不但贵，而且远', '虽然贵，可是远'], 0],
    ],
  },
  {
    title: '慢慢来的咖啡馆', level: 'B2',
    content: `我家附近开了一家很特别的咖啡馆。店里没有无线网络，墙上还挂着一块牌子，写着“请慢慢喝”。老板姓林，以前在一家大公司工作，经常加班到深夜。她说，那时候自己虽然收入不错，却连好好吃一顿饭的时间都没有。辞职以后，她决定开一个让人能够停下来的地方。刚开始生意并不好，很多客人一听说不能上网，转身就走了。然而几个月后，情况慢慢发生了变化。有人来这里写信，有人带孩子来下棋，还有几位老人每天下午聚在一起聊天儿。林老板承认，赚的钱比从前少得多，房租的压力也让她睡不着觉。尽管如此，她并不后悔，因为她终于知道自己想过什么样的生活了。`,
    q: [
      ['¿Qué tiene de particular el café?', ['No tiene internet', 'Solo abre de noche', 'No cobra las bebidas'], 0],
      ['¿Cómo fue el negocio al principio?', ['Un éxito desde el primer día', 'Malo, muchos clientes se iban', 'Regular, solo iban niños'], 1],
      ['¿Qué piensa la dueña ahora?', ['Que volverá a la empresa', 'Que debe poner internet', 'Que no se arrepiente'], 2],
    ],
    g: [
      ['虽然收入不错，却连', '虽然…却…', '却 significa «sin embargo» y va después del sujeto, antes del verbo. Es más escrito que 可是.', '¿Dónde va 却?', ['他很忙，却他很快乐', '他很忙，他却很快乐', '却他很忙，他很快乐'], 1],
      ['尽管如此', '尽管如此', '«A pesar de eso». Retoma lo anterior para contrastarlo y es propio de un registro más formal.', '尽管如此 significa…', ['A pesar de eso', 'Por lo tanto', 'Por ejemplo'], 0],
    ],
  },
]
