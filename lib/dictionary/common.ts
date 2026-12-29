// Palabras muy frecuentes cuya entrada de diccionario confunde más de lo que ayuda (artículos,
// contracciones, partículas). Revisadas a mano.
export const FRENCH_COMMON: Record<string, string> = {
  ma: 'mi (femenino)', mon: 'mi', mes: 'mis', ta: 'tu (femenino)', ton: 'tu; tono', tes: 'tus',
  sa: 'su (femenino)', son: 'su (son père: su padre); sonido', ses: 'sus', notre: 'nuestro, nuestra', nos: 'nuestros, nuestras', votre: 'su, vuestro',
  vos: 'sus, vuestros', leur: 'su (de ellos); les', leurs: 'sus (de ellos)', cette: 'esta, esa', ces: 'estos, esos', cet: 'este, ese',
  tout: 'todo', toute: 'toda', tous: 'todos', toutes: 'todas', me: 'me', te: 'te',
  lui: 'le; él', moi: 'yo, mí', toi: 'tú, ti', quel: 'qué, cuál', quelle: 'qué, cuál (femenino)', quels: 'qué, cuáles',
  quelles: 'qué, cuáles (femenino)', avoir: 'tener; haber', a: 'tiene; ha (avoir)', as: 'tienes; has (avoir)', ai: 'tengo; he (avoir)', avons: 'tenemos; hemos (avoir)',
  avez: 'tienen, tenéis; han (avoir)', ont: 'tienen; han (avoir)', 'être': 'ser; estar', suis: 'soy, estoy (être); sigo (suivre)', es: 'eres, estás (être)', est: 'es, está (être); este',
  sommes: 'somos, estamos (être)', 'êtes': 'son, están; sois (être)', sont: 'son, están (être)', aller: 'ir', vais: 'voy (aller)', vas: 'vas (aller)',
  va: 'va (aller)', allons: 'vamos (aller)', allez: 'van, vais (aller)', vont: 'van (aller)', soeur: 'hermana', 'sœur': 'hermana',
  le: 'el', la: 'la', les: 'los, las', "l'": 'el, la (ante vocal)', un: 'un', une: 'una',
  des: 'unos, unas; de los, de las', du: 'del; algo de', au: 'al', aux: 'a los, a las', de: 'de', "d'": 'de',
  'à': 'a, en', et: 'y', ou: 'o', 'où': 'donde', je: 'yo', "j'": 'yo',
  tu: 'tú', il: 'él', elle: 'ella', on: 'uno, se, nosotros', nous: 'nosotros', vous: 'usted, ustedes, vosotros',
  ils: 'ellos', elles: 'ellas', ne: 'no (negación)', "n'": 'no (negación)', pas: 'no (con ne); paso', que: 'que',
  "qu'": 'que', qui: 'quien, que', ce: 'este, eso', "c'": 'esto, eso', 'ça': 'eso', se: 'se',
  "s'": 'se; si', dans: 'en, dentro de', avec: 'con', pour: 'para, por', sur: 'sobre', en: 'en; de ello',
}

// Palabras frecuentes de las lecciones y lecturas, con el sentido que de verdad tienen ahí.
const FRENCH_FIXES = `
  y=allí; en ello|mais=pero|très=muy|an=año|ans=años|faut=hay que, hace falta (falloir)|
  falloir=ser necesario, hacer falta|si=si; sí (respuesta a una negación)|bien=bien|par=por|fait=hace; hecho (faire)|après=después (de)|
  peu=poco|euro=euro|euros=euros|depuis=desde, desde hace|ici=aquí|jour=día|
  jours=días|avant=antes (de)|plaît=gusta (plaire); s'il vous plaît: por favor|plaire=gustar|beaucoup=mucho|aimer=gustar; amar, querer|
  aussi=también; tan (en comparaciones)|trop=demasiado|sans=sin|monde=mundo; gente (tout le monde: todos)|mal=mal; dolor|alors=entonces|
  cours=clase, curso|cour=patio; tribunal|bus=autobús|là=allí, ahí|pleuvoir=llover|pleut=llueve (pleuvoir)|
  moins=menos|difficile=difícil|restaurant=restaurante|ensemble=juntos|salle=sala|jusque=hasta|
  jusqu'=hasta|connaître=conocer|connais=conozco, conoces (connaître)|connaît=conoce (connaître)|accord=acuerdo|quelque=algún, alguna|
  dit=dice; dicho (dire)|dire=decir|homme=hombre|pense=pienso, piensa (penser)|penser=pensar|pu=podido (pouvoir)|
  dont=del que, de la que; cuyo|passé=pasado|passer=pasar|bain=baño|bains=baños|autre=otro, otra|
  autres=otros, otras|comme=como|celui=el que, aquel|celle=la que, aquella|ceux=los que, aquellos|celles=las que, aquellas|
  premier=primero|première=primera|surtout=sobre todo|auras=tendrás; habrás (avoir)|aura=tendrá; habrá (avoir)|verre=vaso; vidrio|
  coûter=costar|coûte=cuesta (coûter)|parce=parce que: porque|lever=levantar|lève=levanta (lever)|fermé=cerrado|
  côté=lado|préparer=preparar|prépare=prepara (préparer)|coucher=acostar|couche=acuesta (coucher); capa|vers=hacia|
  droit=derecho; recto|mer=mar|décider=decidir|décidé=decidido|sonner=sonar|vite=rápido, deprisa|
  sais=sé, sabes (savoir)|savoir=saber|certain=cierto, seguro|certains=algunos|certaines=algunas|chacun=cada uno|
  chacune=cada una|village=pueblo|plante=planta|plantes=plantas|tourner=girar|air=aire; aspecto (avoir l'air: parecer)|
  bonne=buena|bonnes=buenas|port=puerto|photo=foto|rire=reír; risa|riait=reía (rire)|
  facteur=cartero; factor|employé=empleado|tableau=cuadro; pizarra|ouvert=abierto|ouverte=abierta|demande=pregunta, pide (demander); solicitud|
  lettre=carta; letra|lettres=cartas; letras|mettre=poner|seulement=solamente|changer=cambiar|aucun=ningún, ninguno|
  aucune=ninguna|donner=dar|presque=casi|lequel=cuál; el cual|laquelle=cuál; la cual|lesquels=cuáles; los cuales|
  lesquelles=cuáles; las cuales|auquel=al cual|auxquels=a los cuales|duquel=del cual|week-end=fin de semana|week=week-end: fin de semana|
  end=week-end: fin de semana|revoir=volver a ver; au revoir: adiós|demi=medio|demie=media|deuxième=segundo|film=película|
  bas=bajo, abajo|face=cara; en face: enfrente|grave=grave, serio|août=agosto|monter=subir|réveiller=despertar|
  longtemps=mucho tiempo|arrivé=llegado (arriver)|arrivée=llegada|utile=útil|coup=golpe; tout à coup: de repente|mouillé=mojado|
  offre=oferta; ofrece (offrir)|offres=ofertas; ofreces (offrir)|roux=pelirrojo|allée=ido (aller); sendero|oublie=olvido, olvida (oublier)|gros=grande, gordo|
  laisser=dejar|doucement=despacio, suavemente|brun=marrón, moreno|brûler=quemar|enfin=por fin, al final|compter=contar|
  compte=cuenta|directrice=directora|veille=víspera|silence=silencio|résultat=resultado|simple=simple, sencillo|
  lieu=lugar; avoir lieu: tener lugar|commune=municipio|collège=escuela secundaria|classe=clase|contre=contra; par contre: en cambio|servir=servir|
  sert=sirve (servir)|mars=marzo|mai=mayo|juin=junio|juillet=julio|janvier=enero|
  février=febrero|avril=abril|septembre=septiembre|octobre=octubre|novembre=noviembre|décembre=diciembre|
  claire=clara, luminosa|afin=afin de: para, con el fin de|gens=gente|époque=época|commerçant=comerciante|chercheur=investigador|
  inquiétant=inquietante|inquiétante=inquietante|relayer=difundir, transmitir|démenti=desmentido|source=fuente|belle=bella, hermosa|
  parfait=perfecto|croissant=cruasán; creciente|crêpe=crepe, panqueque|crêpes=crepes, panqueques|excuser=disculpar|sûr=seguro; bien sûr: claro|
  reposer=descansar (se reposer)|adorer=encantar, adorar|triste=triste|journée=día (su duración)|déjeuner=almorzar; almuerzo|petit-déjeuner=desayuno|
  tien=tuyo|tienne=tuya|mien=mío|mienne=mía|sien=suyo|sienne=suya|
  jouer=jugar; tocar (música)|joue=juega (jouer); mejilla|rivière=río|promener=pasear|champ=campo|champs=campos|
  préféré=favorito|préférer=preferir|entendre=oír|entendu=oído (entendre); bien entendu: por supuesto|quitter=dejar, irse de|vraiment=de verdad, realmente|
  foulard=pañuelo|aussitôt=enseguida|papa=papá|maman=mamá|écrit=escrito|écrire=escribir|
  manque=falta|manquer=faltar; perder|assez=bastante, suficiente|avion=avión|faites=hacen, hacéis (faire)|fondre=derretir|
  suite=continuación; tout de suite: enseguida|salé=salado|étude=estudio|études=estudios|abandonner=abandonar|nouveau=nuevo|
  nouvelle=nueva; noticia|nouveaux=nuevos|nouvel=nuevo (ante vocal)|vivre=vivir|partagé=compartido|partager=compartir|
  immédiatement=inmediatamente|environ=aproximadamente|quinze=quince|trente=treinta|quarante=cuarenta|cinquante=cincuenta|
  soixante=sesenta|onze=once|douze=doce|treize=trece|quatorze=catorce|seize=dieciséis|
  mille=mil|vingts=quatre-vingts: ochenta|car=porque; autocar|entrée=entrada|vécu=vivido (vivre)|moment=momento|
  arrêter=parar|arrêt=parada|écran=pantalla|valoir=valer|vaudrait=valdría (valoir)|salarié=empleado, asalariado|
  route=carretera|routes=carreteras|charger=cargar|chargé=cargado|consommer=consumir|long=largo|
  longue=larga|longues=largas|compenser=compensar|fatigue=cansancio|diminuer=disminuir|doute=duda|
  cantine=comedor (escolar o de empresa)|cantines=comedores (escolares)|jeter=tirar, botar|tiers=tercio|mauvais=malo|mauvaise=mala|
  élève=alumno, alumna|élèves=alumnos|vrai=verdadero, cierto|interdiction=prohibición|contrôler=controlar|raison=razón|
  point=punto|croire=creer|croit=cree (croire)|sembler=parecer|semble=parece (sembler)|quelqu'un=alguien|
  règle=regla|règles=reglas|joignable=localizable, que se puede contactar|entre=entre; entra (entrer)|auprès=auprès de: junto a|justifier=justificar|
  content=contento|contente=contenta|ni=ni|découvert=descubierto|inattendu=inesperado|inattendue=inesperada|
  attente=espera|grâce=gracia; grâce à: gracias a|mesure=medida|moitié=mitad|détruire=destruir|voix=voz|
  haut=alto|haute=alta|marcher=caminar; funcionar|marche=camina (marcher); marcha|tromper=engañar; se tromper: equivocarse|mis=puesto (mettre)|
  dame=señora|librairie=librería|bibliothèque=biblioteca|millier=millar|milliers=miles|parmi=entre|
  régner=reinar|inquiétude=inquietud|lancer=lanzar|fier=orgulloso|fière=orgullosa|réseau=red|
  réseaux=redes|faux=falso|fausse=falsa|parole=palabra|transmettre=transmitir|début=comienzo|
  facile=fácil|seconde=segunda; segundo (tiempo)|permis=permiso; permitido|prêt=listo; préstamo|prête=lista; presta (prêter)|lis=leo, lees (lire)|
  ris=ríes, río (rire)|française=francesa|douche=ducha|citron=limón|bouche=boca|frigo=refrigerador|
  carton=caja de cartón|problème=problema|problèmes=problemas|crier=gritar|odeur=olor|boîte=caja|
  pleine=llena|fâché=enojado|fâchée=enojada|asseoir=sentar|assis=sentado|assise=sentada|
  allions=íbamos (aller)|étrange=extraño|campagne=campo; campaña|maître=maestro|serveur=camarero, mozo|patient=paciente|
  partiel=parcial|lycée=secundaria, liceo|sévère=severo|cheval=caballo|rond=redondo|ronde=redonda|
  habiller=vestir|sortie=salida|ramasser=recoger|affaire=asunto|affaires=cosas, pertenencias; negocios|gronder=regañar|
  détester=detestar|dépêcher=se dépêcher: apurarse|attention=cuidado; atención|appareil=aparato|appareils=aparatos|décevoir=decepcionar|
  déçu=decepcionado|déçue=decepcionada|voilà=ahí está, eso es|sèchement=secamente|vélos=bicicletas|magnifique=magnífico|
  morceau=trozo|morceaux=trozos|fin=fin, final; fino|fins=finos; finales|saler=salar|poivrer=poner pimienta|
  bol=tazón|bols=tazones|poser=poner, dejar|tranche=rebanada|finement=finamente|coupe=corta (couper); copa|
  éplucher=pelar|terre=tierra|plat=plato; plano|diplôme=título, diploma|vieillir=envejecer|eux=ellos|
  relire=releer|relis=relee (relire)|ceci=esto|cela=eso|bord=orilla, borde|durer=durar|
  élevé=alto, elevado|obtenir=obtener|carré=cuadrado|gardien=guardia|pâle=pálido|interroger=interrogar|
  âgé=mayor, de edad|âgée=mayor, de edad|fermeture=cierre|pleurer=llorar|contenir=contener|expliquer=explicar|
  connu=conocido|mort=muerte; muerto|morte=muerta|mourir=morir|naissance=nacimiento|porter=llevar|
  plainte=denuncia, queja|plaindre=se plaindre: quejarse|gratuit=gratis|épuisé=agotado|entreprises=empresas|essayer=intentar; probar|
  différent=diferente|davantage=más|profiter=aprovechar|mériter=merecer|créer=crear|poubelle=basurero|
  forêt=bosque|détendre=relajar (se détendre)|repose=descansa (se reposer)|outil=herramienta|outils=herramientas|récréation=recreo|
  tort=error; avoir tort: estar equivocado|juste=justo; solo|effet=efecto; en effet: en efecto|ravi=encantado|ravie=encantada|joie=alegría|
  pourvu=pourvu que: ojalá|remplacer=reemplazar|direction=dirección|bénéficier=beneficiarse|bilan=balance|essai=prueba, ensayo|
  essais=pruebas, ensayos|interdit=prohibido|interdite=prohibida|directeur=director|réunir=reunir|file=fila|
  repartir=volver a irse|service=servicio|avancer=avanzar, adelantar|sentir=sentir; oler|concerné=involucrado|concernés=involucrados|
  réglé=resuelto|cuisinière=cocinera; cocina (aparato)|revenir=volver|revient=vuelve (revenir)|match=partido|court=corto; corre (courir)|
  forme=forma|vitesse=velocidad|précieux=valioso|précieuse=valiosa|change=cambia (changer)|rapidement=rápidamente|
  récolte=cosecha|récoltes=cosechas|bande=banda; bande dessinée: cómic|bandes=bandes dessinées: cómics|dessiner=dibujar|bizarrement=de forma rara|
  quart=cuarto|entraîner=entrenar|blague=broma, chiste|mot=palabra|mots=palabras|concentrer=concentrar|
  roman=novela|tenir=sostener, tener|tenait=tenía (tenir)|suivre=seguir|suivant=siguiente|existe=existe|
  libraire=librero|surpris=sorprendido|marier=casar|défendre=defender|parking=estacionamiento|rejoindre=reunirse con|
  aide=ayuda|prévu=previsto|prévue=prevista|promesse=promesa|centre=centro|traverser=cruzar|
  maire=alcalde|moquer=se moquer: burlarse|pénible=pesado, molesto|terrasse=terraza|stationnement=estacionamiento|stationner=estacionar|
  ralentir=ir más despacio|toucher=tocar|touche=toca, afecta (toucher)|achat=compra|baisser=bajar|assister=asistir|
  animé=animado|remettre=volver a poner; entregar|commun=común|prioritaire=que tiene prioridad|souffrir=sufrir|souffre=sufre (souffrir)|
  théâtre=teatro|préciser=precisar|précisé=precisado|polluer=contaminar|fois=vez|auteur=autor|
  bouteille=botella|bouteilles=botellas|garder=guardar|effectuer=realizar|détecter=detectar|détecté=detectado|
  tant=tanto|tarder=tardar|reprendre=retomar|propos=palabras; à propos de: acerca de|revanche=revancha; en revanche: en cambio|menacer=amenazar|
  ministre=ministro|trompeur=engañoso|terrain=terreno|trentaine=unos treinta|apporter=traer|graine=semilla|
  graines=semillas|donné=dado (donner)|installer=instalar|récupérateur=recuperador, colector|fixer=fijar|surprendre=sorprender|
  rencontre=encuentro|rencontres=encuentros|complet=completo, lleno|railler=burlarse de|pester=quejarse, maldecir|formulaire=formulario|
  exemplaire=ejemplar, copia|exemplaires=ejemplares, copias|grief=queja|griefs=quejas|fondement=fundamento|toutefois=sin embargo|
  force=fuerza; à force de: a fuerza de|réclamer=reclamar|instantanéité=instantaneidad|remplir=llenar; cumplir|accorder=conceder|accordé=concedido|
  élu=elegido; cargo electo|agir=actuar; il s'agit de: se trata de|évidemment=evidentemente|obséder=obsesionar|chiffre=cifra|chiffres=cifras|
  durée=duración|tartine=tostada, rebanada untada|confiture=mermelada|troisième=tercero|ordinateur=computadora|moustache=bigote|
  coquillage=concha marina|coquillages=conchas marinas|baigner=se baigner: bañarse|baignée=bañada|boulanger=panadero|frapper=golpear, tocar (la puerta)|
  frappé=tocado a la puerta (frapper)|arroser=regar|revenu=vuelto (revenir); ingreso|invité=invitado|pâte=masa|façon=manera|
  aise=à l'aise: cómodo, a gusto|remarquer=notar|couleur=color|ciel=cielo|objet=objeto|objets=objetos|
  perceuse=taladro|perceuses=taladros|tente=carpa|tentes=carpas|coudre=coser|besoin=necesidad; avoir besoin de: necesitar|
  rapporter=devolver, traer de vuelta|constat=constatación|vie=vida|fabrication=fabricación|métal=metal|métaux=metales|
  renoncer=renunciar|posséder=poseer|matériel=material, equipo|abîmer=dañar|abîmé=dañado|bout=extremo, final; au bout de: al cabo de|
  panne=avería|pannes=averías|rare=raro, escaso|échanger=intercambiar|désormais=desde ahora|bricolage=arreglos caseros|
  succès=éxito|demeurer=permanecer; vivir|demeure=sigue siendo (demeurer)|dépendre=depender|dépend=depende (dépendre)|dès=desde, a partir de|
  partout=en todas partes|défaut=defecto|joli=bonito|jolie=bonita|quelques-uns=algunos|toujours=siempre; todavía|
  moi-même=yo mismo|chez=en casa de|samedi=sábado|marché=mercado; caminado (marcher)|poste=correo (la poste); puesto (le poste)|livre=libro; libra|
  personne=nadie (con ne); persona|plus=más; ya no (con ne)|encore=todavía; otra vez|demander=pedir; preguntar|bonsoir=buenas noches (al llegar)|bonne nuit=buenas noches (al irse a dormir)|
  été=verano; sido, estado (être)|cuisine=cocina|montre=reloj; muestra (montrer)|ferme=granja; cierra (fermer)|goûter=merienda; probar|souvenir=recuerdo|
  porte=puerta; lleva (porter)|marié=casado|voisine=vecina|amie=amiga|père=padre|tour=vuelta; torre|
  sens=sentido|terre-à-terre=práctico|tellement=tan, tanto|plutôt=más bien|sinon=si no|lors=lors de: durante|
  puisque=ya que|lorsque=cuando|tandis=tandis que: mientras que|ainsi=así|autour=alrededor|dehors=afuera|
  dedans=adentro|dessous=debajo|quand même=de todos modos|`
for (const pair of FRENCH_FIXES.split('|')) {
  const [word, meaning] = pair.trim().split('=')
  if (word) FRENCH_COMMON[word] ??= meaning
}

export const CHINESE_COMMON: Record<string, [pinyin: string, meaning: string]> = {
  的: ['de', 'de (posesión o descripción)'], 了: ['le', 'acción completada o cambio (partícula)'],
  着: ['zhe', 'acción o estado que dura (partícula)'], 过: ['guò', 'haber hecho alguna vez (tras un verbo); pasar'],
  得: ['de', 'une el verbo con cómo se hace; děi: tener que'], 地: ['de', 'forma adverbios; dì: suelo, tierra'],
  吗: ['ma', 'partícula de pregunta'], 呢: ['ne', '¿y…?; acción en curso (partícula)'], 吧: ['ba', 'partícula de sugerencia'],
  和: ['hé', 'y; con'], 都: ['dōu', 'todos; ambos'], 还: ['hái', 'todavía, también; huán: devolver'], 行: ['xíng', 'está bien; ir; háng: fila, oficio'],
  长: ['cháng', 'largo; zhǎng: crecer'], 个: ['gè', 'clasificador general'], 是: ['shì', 'ser'], 在: ['zài', 'estar en; (acción en curso)'],
  好: ['hǎo', 'bueno, bien'], 大: ['dà', 'grande'], 一: ['yī', 'uno'], 不: ['bù', 'no'], 那: ['nà', 'ese, esa'], 这: ['zhè', 'este, esta'],
  没: ['méi', 'no (con 有 o en pasado)'], 就: ['jiù', 'entonces; justo; pronto'], 也: ['yě', 'también'], 很: ['hěn', 'muy'], 要: ['yào', 'querer; ir a'],
  便宜: ['piányi', 'barato'], 觉得: ['juéde', 'opinar, sentir'], 睡觉: ['shuìjiào', 'dormir'], 教: ['jiāo', 'enseñar'], 为: ['wèi', 'para, por'],
  他: ['tā', 'él'], 她: ['tā', 'ella'], 它: ['tā', 'ello (cosas, animales)'], 有: ['yǒu', 'tener, haber'], 从: ['cóng', 'desde'], 对: ['duì', 'correcto; hacia'],
  把: ['bǎ', 'introduce el objeto; clasificador de sillas, llaves…'], 被: ['bèi', 'marca la pasiva'], 给: ['gěi', 'dar; a, para'], 跟: ['gēn', 'con'],
}

// Lectura habitual de palabras del curso con varias pronunciaciones en el diccionario (tono como número).
export const COURSE_PINYIN: Record<string, string> = Object.fromEntries(
  '雨=yu3|六=liu4|几=ji3|猫=mao1|号=hao4|喝=he1|好吃=hao3 chi1|上=shang4|多少=duo1 shao5|东西=dong1 xi5|会=hui4|说=shuo1|写=xie3|读=du2|看=kan4|听=ting1|喂=wei2|离=li2|地方=di4 fang5|告诉=gao4 su5|更=geng4|远=yuan3|踢足球=ti1 zu2 qiu2|打篮球=da3 lan2 qiu2|别=bie2|累=lei4|洗=xi3|出来=chu1 lai5|跑=pao3|过去=guo4 qu5|起来=qi3 lai5|骑=qi2'
    .split('|')
    .map((pair) => pair.split('='))
)

export const GERMAN_COMMON: Record<string, string> = {
  der: 'el', die: 'la; los, las', das: 'lo, el (neutro); eso', den: 'el, al; a los', dem: 'al, a la', des: 'del',
  ein: 'un', eine: 'una', einen: 'un (acusativo)', einem: 'a un', einer: 'de una, a una', eines: 'de un',
  jeder: 'cada, cada uno', jede: 'cada', jedes: 'cada', jeden: 'cada', andere: 'otro, otra', anderen: 'otros, otras',
  und: 'y', oder: 'o', aber: 'pero', ich: 'yo', du: 'tú', er: 'él', sie: 'ella; ellos; usted', es: 'ello', wir: 'nosotros', ihr: 'vosotros; su (de ella/ellos)',
  nicht: 'no', kein: 'ningún', ist: 'es, está (sein)', sind: 'son, están (sein)', war: 'era, estaba (sein)', hat: 'tiene, ha (haben)',
  in: 'en', im: 'en el', am: 'en el, junto al', zu: 'a, hacia; demasiado', zum: 'al, para el', zur: 'a la', mit: 'con', von: 'de', für: 'para', auf: 'sobre, en',
}

export const ENGLISH_COMMON: Record<string, string> = {
  the: 'el, la, los, las', a: 'un, una', an: 'un, una', and: 'y', or: 'o', but: 'pero', of: 'de', to: 'a; para', in: 'en', on: 'en, sobre', at: 'en, a',
  for: 'para, por', with: 'con', i: 'yo', you: 'tú, usted, ustedes', he: 'él', she: 'ella', it: 'ello, eso', we: 'nosotros', they: 'ellos',
  is: 'es, está', are: 'son, están', was: 'era, estaba', were: 'eran, estaban', am: 'soy, estoy', be: 'ser, estar', not: 'no',
  saw: 'vio, vi (pasado de see); sierra', went: 'fue, fui (pasado de go)', see: 'ver', go: 'ir', got: 'consiguió, recibió (pasado de get)',
  this: 'este, esto', that: 'ese, eso; que', my: 'mi', his: 'su (de él)', her: 'su (de ella); la', their: 'su (de ellos)', do: 'hacer; (auxiliar)', does: 'hace; (auxiliar)',
}
