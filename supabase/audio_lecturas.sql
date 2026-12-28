-- Lecturas de dominio público con audio de LibriVox. Solo inserta; no borra ni cambia nada.
begin;
insert into texts (title, content, language, level, source, word_count, source_type)
select 'Le Corbeau et le Renard', 'Maître corbeau, sur un arbre perché,
Tenait en son bec un fromage.
Maître renard, par l’odeur alléché,
Lui tint à peu près ce langage :
Hé ! bonjour, monsieur du corbeau.
Que vous êtes joli ! que vous me semblez beau !
Sans mentir, si votre ramage
Se rapporte à votre plumage,
Vous êtes le phénix des hôtes de ces bois.
À ces mots le corbeau ne se sent pas de joie ;
Et, pour montrer sa belle voix,
Il ouvre un large bec, laisse tomber sa proie.
Le renard s’en saisit, et dit : Mon bon monsieur,
Apprenez que tout flatteur
Vit aux dépens de celui qui l’écoute :
Cette leçon vaut bien un fromage, sans doute.
Le corbeau, honteux et confus,
Jura, mais un peu tard, qu’on ne l’y prendrait plus.', 'fr', 'B2', 'Wikisource y LibriVox (dominio público)', 131, 'curated'
where not exists (select 1 from texts where title = 'Le Corbeau et le Renard');
insert into texts (title, content, language, level, source, word_count, source_type)
select 'La Cigale et la Fourmi', 'La cigale, ayant chanté
Tout l’été,
Se trouva fort dépourvue
Quand la bise fut venue :
Pas un seul petit morceau
De mouche ou de vermisseau.
Elle alla crier famine
Chez la fourmi, sa voisine,
La priant de lui prêter
Quelque grain pour subsister
Jusqu’à la saison nouvelle.
Je vous paierai, lui dit-elle,
Avant l’oût, foi d’animal,
Intérêt et principal.
La fourmi n’est pas prêteuse :
C’est là son moindre défaut.
Que faisiez-vous au temps chaud ?
Dit-elle à cette emprunteuse. —
Nuit et jour à tout venant
Je chantais, ne vous déplaise. —
Vous chantiez, j’en suis fort aise !
Eh bien ! dansez maintenant.', 'fr', 'B2', 'Wikisource y LibriVox (dominio público)', 109, 'curated'
where not exists (select 1 from texts where title = 'La Cigale et la Fourmi');
insert into texts (title, content, language, level, source, word_count, source_type)
select 'Le petit Chaperon rouge', 'Il était une fois une petite fille de village, la plus éveillée
qu’on eût su voir : sa mère en était folle, et sa mère-grand
plus folle encore. Cette bonne femme lui fit faire un petit
chaperon rouge qui lui seyait si bien, que partout on l’appelait
le petit Chaperon rouge.
Un jour, sa mère ayant cuit et fait des galettes, lui dit :
« Va voir comment se porte ta mère-grand, car on m’a dit
qu’elle était malade. Porte-lui une galette et ce petit pot de
beurre. »
Le petit Chaperon rouge partit aussitôt pour aller chez sa
mère-grand, qui demeurait dans un autre village. En passant
dans un bois, elle rencontra compère le Loup, qui eut bien
envie de la manger ; mais il n’osa, à cause de quelques
bûcherons qui étaient dans la forêt. Il lui demanda où elle
allait. La pauvre enfant, qui ne savait pas qu’il était dangereux
de s’arrêter à écouter un loup, lui dit : Je vais voir ma
mère-grand, et lui porter une galette, avec un petit pot de
beurre, que ma mère lui envoie. — Demeure-t-elle bien loin ?
lui dit le loup. — Oh ! oui, dit le petit Chaperon rouge ; c’est
par delà le moulin que vous voyez tout là-bas, à la première
maison du village. — Eh bien ! dit le Loup, je veux l’aller
voir aussi : je m’y en vais par ce chemin-ci, et toi par ce
chemin-là ; et nous verrons à qui plus tôt y sera.
Le Loup se mit à courir de toute sa force par le chemin qui
était le plus court, et la petite fille s’en alla par le chemin le
plus long, s’amusant à cueillir des noisettes, à courir après des papillons, et à faire des bouquets des petites fleurs
qu’elle rencontrait.
Le Loup ne fut pas longtemps à arriver à la maison de la
mère-grand ; il heurte : toc, toc. — Qui est là ? — C’est votre
fille, le petit Chaperon rouge, dit le Loup en contrefaisant
sa voix, qui vous apporte une galette et un petit pot de
beurre, que ma mère vous envoie. — La bonne mère-grand,
qui était dans son lit, à cause qu’elle se trouvait un peu mal,
lui cria : Tire la chevillette, la bobinette cherra. — Le Loup
tira la chevillette, et la porte s’ouvrit. Il se jeta sur la bonne
femme, et la dévora en moins de rien, car il y avait plus de
trois jours qu’il n’avait mangé.
Ensuite il ferma la porte, et s’alla coucher dans le lit de
la mère-grand, en attendant le petit Chaperon rouge, qui,
quelque temps après, vint heurter à la porte : toc, toc. —
Qui est là ? — Le petit Chaperon rouge, qui entendit la
grosse voix du Loup, eut peur d’abord, mais, croyant que sa
mère-grand était enrhumée, répondit : C’est votre fille, le
petit Chaperon rouge, qui vous apporte une galette et un
petit pot de beurre, que ma mère vous envoie. — Le Loup
lui cria en adoucissant un peu sa voix : Tire la chevillette, la
bobinette cherra. — Le petit Chaperon rouge tira la chevillette,
et la porte s’ouvrit.
Le Loup, la voyant entrer, lui dit en se cachant dans le
lit, sous la couverture : Mets la galette et le petit pot de
beurre sur la huche, et viens te coucher avec moi. Le petit
Chaperon rouge se déshabille, et va se mettre dans le lit, où
elle fut bien étonnée de voir comment sa mère-grand était
faite en son déshabillé. — Elle lui dit : Ma mère-grand, que
vous avez de grands bras ! — C’est pour mieux t’embrasser,
ma fille ! — Ma mère-grand, que vous avez de grandes jambes !
— C’est pour mieux courir, mon enfant ! — Ma mère-grand,
que vous avez de grandes oreilles ! — C’est pour mieux
écouter, mon enfant ! — Ma mère-grand, que vous avez de
grands yeux ! — C’est pour mieux te voir, mon enfant ! —
Ma mère-grand, que vous avez de grandes dents ! — C’est
pour te manger ! Et, en disant ces mots, ce méchant Loup se
jeta sur le petit Chaperon rouge, et la mangea.', 'fr', 'B2', 'Wikisource y LibriVox (dominio público)', 703, 'curated'
where not exists (select 1 from texts where title = 'Le petit Chaperon rouge');
insert into texts (title, content, language, level, source, word_count, source_type)
select '一件小事', '我从乡下跑到京城里，一转眼已经六年了。其间耳闻目睹的所谓国家大事，算起来也很不少；但在我心里，都不留什么痕迹，倘要我寻出这些事的影响来说，便只是增长了我的坏脾气，——老实说，便是教我一天比一天的看不起人。 
但有一件小事，却于我有意义，将我从坏脾气里拖开，使我至今忘记不得。
这是民国六年的冬天，大北风刮得正猛，我因为生计关系，不得不一早在路上走。一路几乎遇不见人，好容易才雇定了一辆人力车，教他拉到S门去。不一会，北风小了，路上浮尘早已刮净，剩下一条洁白的大道来，车夫也跑得更快。刚近S门，忽而车把上带著一个人，慢慢地倒了。
跌倒的是一个女人，花白头发，衣服都很破烂。伊从马路边上突然向车前横截过来；车夫已经让开道，但伊的破棉背心没有上扣，微风吹著，向外展开，所以终于兜著车把。幸而车夫早有点停步，否则伊定要栽一个大斤斗，跌到头破血出了。
伊伏在地上；车夫便也立住脚。我料定这老女人并没有伤，又没有别人看见，便很怪他多事，要自己惹出是非，也误了我的路。
我便对他说，『没有什么的。走你的罢！』
车夫毫不理会，——或者并没有听到，——却放下车子，扶那老女人慢慢起来，搀着臂膊立定，向伊说：
『你怎么啦？』
『我摔坏了。』
我想，我眼见你慢慢倒地，怎么会摔坏呢，装腔作势罢了，这真可憎恶。车夫多事，也正是自讨苦吃，现在你自己想法去。
车夫听了这老女人的话，却毫不踌躇，仍然搀著伊的臂膊，便一步一步的向前走。我有些诧异，忙看前面，是一所巡警分驻所，大风之后，外面也不见人。这车夫扶著那老女人，便正是向那大门走去。
我这时突然感到一种异样的感觉，觉得他满身灰尘的后影，刹时高大了，而且愈走愈大，须仰视才见。而且他对于我，渐渐的又几乎变成一种威压，甚而至于要榨出皮袍下面藏著的『小』来。
我的活力这时大约有些凝滞了，坐着没有动，也没有想，直到看见分驻所里走出一个巡警，才下了车。
巡警走近我说，『你自己雇车罢，他不能拉你了。』
我没有思索的从外套袋里抓出一大把铜元，交给巡警，说，『请你给他……』
风全住了，路上还很静。我走着，一面想，几乎怕敢想到我自己。以前的事姑且搁起，这一大把铜元又是什么意思？奖他么？我还能裁判车夫么？我不能回答自己。
这事到了现在，还是时时记起。我因此也时时熬了苦痛，努力的要想到我自己。几年来的文治武力，在我早如幼小时候所读过的『子曰诗云』一般，背不上半句了。独有这一件小事，却总是浮在我眼前，有时反更分明，教我惭愧，催我自新，并且增长我的勇气和希望。', 'zh', 'B2', 'Wikisource y LibriVox (dominio público)', 602, 'curated'
where not exists (select 1 from texts where title = '一件小事');
commit;
