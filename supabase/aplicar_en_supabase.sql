-- Generado por scripts/build-sql.mjs. Pegar entero en Supabase → SQL Editor y pulsar Run.
begin;

-- 1) Explicaciones y preguntas en otros idiomas
-- Contenido educativo en el idioma nativo del usuario.
--
-- Las explicaciones de gramática y las preguntas de comprensión estaban escritas solo en español.
-- Esta columna dice en qué idioma está cada fila. Lo existente queda como 'es'; las versiones en
-- en/fr/de/zh se cargan con `node scripts/seed-i18n-content.mjs` (ver supabase/i18n_content.json).
--
-- Ejecutar una vez en Supabase → SQL Editor. Es idempotente.

alter table grammar_points
  add column if not exists explanation_lang text not null default 'es';

alter table comprehension_questions
  add column if not exists explanation_lang text not null default 'es';

create index if not exists grammar_points_text_lang_idx
  on grammar_points (text_id, explanation_lang);

create index if not exists comprehension_questions_text_lang_idx
  on comprehension_questions (text_id, explanation_lang);

insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, 'Why "j''avais" and not "j''ai eu"?', 'The imparfait ("j''avais six ans") describes a background state — how things were — while the passé composé ("j''ai vu") marks the single action that happened during that state. It is the classic "description + event" pattern of narrative French.', 'Why is "j''avais" (imparfait) used instead of "j''ai eu" (passé composé) to give an age?', array['Because it describes a background state, not a single action', 'Because "avoir" never takes the passé composé', 'Because it is an arbitrary rule with no reason'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Le Petit Prince — Chapitre I' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, 'Pourquoi « j''avais » et pas « j''ai eu » ?', 'L''imparfait (« j''avais six ans ») décrit un état de fond — comment étaient les choses — tandis que le passé composé (« j''ai vu ») marque l''action ponctuelle survenue pendant cet état. C''est le schéma classique « description + événement » du récit en français.', 'Pourquoi emploie-t-on « j''avais » (imparfait) et non « j''ai eu » (passé composé) pour donner l''âge ?', array['Parce qu''il décrit un état de fond, pas une action ponctuelle', 'Parce que « avoir » ne se met jamais au passé composé', 'Parce que c''est une règle arbitraire sans raison'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Le Petit Prince — Chapitre I' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, 'Warum „j''avais“ und nicht „j''ai eu“?', 'Das Imparfait („j''avais six ans“) beschreibt einen Hintergrundzustand — wie die Dinge waren —, während das Passé composé („j''ai vu“) die einmalige Handlung markiert, die in diesem Zustand geschah. Das ist das klassische Muster „Beschreibung + Ereignis“ des erzählenden Französisch.', 'Warum steht für die Altersangabe „j''avais“ (Imparfait) und nicht „j''ai eu“ (Passé composé)?', array['Weil es einen Hintergrundzustand beschreibt, keine einmalige Handlung', 'Weil „avoir“ nie im Passé composé steht', 'Weil es eine willkürliche Regel ohne Grund ist'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Le Petit Prince — Chapitre I' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '为什么用 "j''avais" 而不是 "j''ai eu"？', '未完成过去时（"j''avais six ans"）描述背景状态——事物当时的样子；复合过去时（"j''ai vu"）则表示在这种状态下发生的一次性动作。这是法语叙事中经典的“描写 + 事件”模式。', '说年龄时为什么用 "j''avais"（未完成过去时），而不用 "j''ai eu"（复合过去时）？', array['因为它描述的是背景状态，而不是一次性动作', '因为 "avoir" 从不使用复合过去时', '因为这是一条没有理由的任意规则'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Le Petit Prince — Chapitre I' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"sans la mâcher" — sans + infinitive', '"Sans" + infinitive works like "without" + -ing in English: it describes an action that does NOT happen. "Avaler sans mâcher" = to swallow without chewing. The verb after "sans" always stays in the infinitive, never conjugated.', 'What does "sans" + infinitive do in "sans la mâcher"?', array['It shows an action that is NOT done, like "without" + -ing in English', 'It is a special French verb tense', 'It turns the verb into a noun'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Le Petit Prince — Chapitre I' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« sans la mâcher » — sans + infinitif', '« Sans » + infinitif exprime une action qui n''a PAS lieu. « Avaler sans mâcher » = avaler en ne mâchant pas. Le verbe après « sans » reste toujours à l''infinitif, jamais conjugué.', 'Quel rôle joue « sans » + infinitif dans « sans la mâcher » ?', array['Il indique une action qui n''est PAS faite', 'C''est un temps verbal particulier du français', 'Il transforme le verbe en nom'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Le Petit Prince — Chapitre I' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„sans la mâcher“ — sans + Infinitiv', '„Sans“ + Infinitiv entspricht dem deutschen „ohne … zu“: Es beschreibt eine Handlung, die NICHT stattfindet. „Avaler sans mâcher“ = schlucken, ohne zu kauen. Das Verb nach „sans“ bleibt immer im Infinitiv, nie konjugiert.', 'Welche Funktion hat „sans“ + Infinitiv in „sans la mâcher“?', array['Es zeigt eine Handlung, die NICHT passiert, wie „ohne … zu“', 'Es ist eine besondere französische Zeitform', 'Es macht aus dem Verb ein Nomen'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Le Petit Prince — Chapitre I' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"sans la mâcher" —— sans + 不定式', '"Sans" + 不定式相当于汉语的“不……就……”或“没有……地”，表示某个动作没有发生。"Avaler sans mâcher" 就是“不嚼就吞下”。"sans" 后面的动词永远用不定式，不变位。', '在 "sans la mâcher" 中，"sans" + 不定式起什么作用？', array['表示没有做某个动作', '它是法语里一种特殊的时态', '它把动词变成名词'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Le Petit Prince — Chapitre I' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, 'Why is "auf" at the end?', '"Aufstehen" (to get up) is a separable verb: the prefix "auf" splits off and goes to the end of the main clause ("Ich stehe ... auf"). In the infinitive the two parts stay together, but in a conjugated sentence they always separate.', 'Where does the prefix "auf" of "aufstehen" go in a main clause?', array['At the end of the clause', 'Always attached to the verb, as in the infinitive', 'At the beginning of the clause'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Mein Tag — Ein einfacher Text' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, 'Pourquoi « auf » est-il à la fin ?', '« Aufstehen » (se lever) est un verbe à particule séparable : le préfixe « auf » se détache du verbe et passe à la fin de la proposition principale (« Ich stehe ... auf »). À l''infinitif les deux parties restent unies, mais dans une phrase conjuguée elles se séparent toujours.', 'Où se place le préfixe « auf » de « aufstehen » dans une proposition principale ?', array['À la fin de la proposition', 'Toujours collé au verbe, comme à l''infinitif', 'Au début de la proposition'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Mein Tag — Ein einfacher Text' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, 'Warum steht „auf“ am Ende?', '„Aufstehen“ ist ein trennbares Verb: Das Präfix „auf“ löst sich vom Verb und rückt ans Ende des Hauptsatzes („Ich stehe ... auf“). Im Infinitiv bleiben beide Teile zusammen, im konjugierten Satz werden sie immer getrennt.', 'Wo steht das Präfix „auf“ von „aufstehen“ im Hauptsatz?', array['Am Ende des Satzes', 'Immer am Verb, wie im Infinitiv', 'Am Satzanfang'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Mein Tag — Ein einfacher Text' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '为什么 "auf" 在句末？', '"Aufstehen"（起床）是可分动词：前缀 "auf" 会从动词上分离，移到主句句末（"Ich stehe ... auf"）。不定式中两部分连在一起，但在变位的句子里总是分开。', '在主句中，"aufstehen" 的前缀 "auf" 放在哪里？', array['放在句末', '始终和动词连在一起，像不定式那样', '放在句首'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Mein Tag — Ein einfacher Text' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"mit dem Bus" — dative after "mit"', 'The preposition "mit" (with) always takes the dative case. That is why "der Bus" becomes "dem Bus": the article changes form to mark the case, not the noun itself.', 'The preposition "mit" always requires the:', array['Dative', 'Accusative', 'Genitive'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Mein Tag — Ein einfacher Text' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« mit dem Bus » — datif après « mit »', 'La préposition « mit » (avec) se construit toujours avec le datif. C''est pourquoi « der Bus » devient « dem Bus » : c''est l''article qui change de forme pour marquer le cas, pas le nom lui-même.', 'La préposition « mit » exige toujours :', array['Le datif', 'L''accusatif', 'Le génitif'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Mein Tag — Ein einfacher Text' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„mit dem Bus“ — Dativ nach „mit“', 'Die Präposition „mit“ verlangt immer den Dativ. Deshalb wird aus „der Bus“ „dem Bus“: Der Artikel ändert seine Form, um den Fall zu markieren, nicht das Nomen selbst.', 'Die Präposition „mit“ verlangt immer den:', array['Dativ', 'Akkusativ', 'Genitiv'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Mein Tag — Ein einfacher Text' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"mit dem Bus" —— "mit" 后用第三格', '介词 "mit"（和、乘）后面总是接第三格（与格）。所以 "der Bus" 变成 "dem Bus"：变化的是冠词，用来标明格，而不是名词本身。', '介词 "mit" 后面总是要求：', array['第三格（与格）', '第四格（宾格）', '第二格（属格）'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Mein Tag — Ein einfacher Text' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, 'The "it" that means nothing', 'In English, talking about the weather always needs an explicit subject, even though there is nothing real for it to refer to — the "dummy it". You cannot just say "Is sunny"; it has to be "It is sunny".', 'In "It is a sunny day", what does "it" refer to?', array['Nothing in particular — it is required in English to talk about the weather', 'The sun', 'The previous day'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'A Day at the Park' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, 'Le « it » qui ne veut rien dire', 'En anglais, parler de la météo exige toujours un sujet explicite, même s''il ne renvoie à rien de réel : c''est le « dummy it ». On ne peut pas dire simplement « Is sunny » ; il faut « It is sunny » (comme « il fait beau » en français).', 'Dans « It is a sunny day », à quoi renvoie « it » ?', array['À rien de précis — il est obligatoire en anglais pour parler de la météo', 'Au soleil', 'À la veille'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'A Day at the Park' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, 'Das „it“, das nichts bedeutet', 'Im Englischen braucht man beim Wetter immer ein ausdrückliches Subjekt, auch wenn es sich auf nichts Konkretes bezieht — das „dummy it“. Man kann nicht einfach „Is sunny“ sagen, es muss „It is sunny“ heißen (wie das deutsche „es“ in „es regnet“).', 'Worauf bezieht sich „it“ in „It is a sunny day“?', array['Auf nichts Bestimmtes — im Englischen ist es beim Wetter Pflicht', 'Auf die Sonne', 'Auf den Vortag'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'A Day at the Park' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '没有实际意义的 "it"', '在英语中，谈论天气时必须有一个明确的主语，即使它并不指代任何实际的东西——这就是“形式主语 it”。不能只说 "Is sunny"，必须说 "It is sunny"。', '在 "It is a sunny day" 中，"it" 指的是什么？', array['不指具体的东西——英语谈论天气时必须加上它', '太阳', '前一天'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'A Day at the Park' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"Anna and her dog go" — compound subject', 'When two subjects are joined with "and" ("Anna and her dog"), the verb is plural ("go"), even though each subject on its own would be singular ("Anna goes", "the dog goes").', '"Anna and her dog go to the park" uses "go" and not "goes" because:', array['A compound subject always takes a plural verb', 'Anna is a plural noun', 'It is a mistake in the text'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'A Day at the Park' and b.sentence_index = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« Anna and her dog go » — sujet composé', 'Quand deux sujets sont reliés par « and » (« Anna and her dog »), le verbe se met au pluriel (« go »), même si chaque sujet pris seul serait au singulier (« Anna goes », « the dog goes »). C''est le même principe qu''en français : « Anna et son chien vont ».', '« Anna and her dog go to the park » emploie « go » et non « goes » parce que :', array['Un sujet composé met toujours le verbe au pluriel', 'Anna est un nom pluriel', 'C''est une erreur du texte'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'A Day at the Park' and b.sentence_index = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„Anna and her dog go“ — zusammengesetztes Subjekt', 'Werden zwei Subjekte mit „and“ verbunden („Anna and her dog“), steht das Verb im Plural („go“), obwohl jedes Subjekt allein im Singular stünde („Anna goes“, „the dog goes“). Es ist dasselbe Prinzip wie im Deutschen: „Anna und ihr Hund gehen“.', '„Anna and her dog go to the park“ steht mit „go“ und nicht „goes“, weil:', array['Ein zusammengesetztes Subjekt immer ein Verb im Plural verlangt', 'Anna ein Pluralnomen ist', 'Es ein Fehler im Text ist'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'A Day at the Park' and b.sentence_index = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"Anna and her dog go" —— 并列主语', '当两个主语用 "and" 连接时（"Anna and her dog"），动词用复数形式（"go"），尽管每个主语单独出现时是单数（"Anna goes"、"the dog goes"）。这和汉语“安娜和她的狗去”的逻辑一致。', '"Anna and her dog go to the park" 用 "go" 而不是 "goes"，是因为：', array['并列主语的动词总是用复数', 'Anna 是复数名词', '这是文本里的错误'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'A Day at the Park' and b.sentence_index = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"diseñada por" — passive voice', 'The passive voice in Spanish is formed with "ser" + past participle + "por" + the agent who performs the action: "la Sagrada Familia [fue] diseñada por Gaudí" (the Sagrada Familia was designed by Gaudí). The participle agrees in gender and number with the subject ("diseñada", feminine, for "la Sagrada Familia").', '"diseñada por el arquitecto" is a passive. How is it formed?', array['ser/estar + participle + por + agent', 'the participle alone, with no auxiliary verb', 'always with the verb "hacer"'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'La ciudad de mis sueños' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« diseñada por » — la voix passive', 'La voix passive en espagnol se forme avec « ser » + participe passé + « por » + l''agent qui accomplit l''action : « la Sagrada Familia [fue] diseñada por Gaudí » (la Sagrada Familia a été conçue par Gaudí). Le participe s''accorde en genre et en nombre avec le sujet (« diseñada », féminin, pour « la Sagrada Familia »).', '« diseñada por el arquitecto » est une voix passive. Comment se forme-t-elle ?', array['ser/estar + participe + por + agent', 'le participe seul, sans verbe auxiliaire', 'toujours avec le verbe « hacer »'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'La ciudad de mis sueños' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„diseñada por“ — Passiv', 'Das Passiv wird im Spanischen mit „ser“ + Partizip + „por“ + dem Urheber der Handlung gebildet: „la Sagrada Familia [fue] diseñada por Gaudí“ (die Sagrada Família wurde von Gaudí entworfen). Das Partizip stimmt in Genus und Numerus mit dem Subjekt überein („diseñada“, feminin, wegen „la Sagrada Familia“).', '„diseñada por el arquitecto“ ist ein Passiv. Wie wird es gebildet?', array['ser/estar + Partizip + por + Urheber', 'nur das Partizip, ohne Hilfsverb', 'immer mit dem Verb „hacer“'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'La ciudad de mis sueños' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"diseñada por" —— 被动语态', '西班牙语的被动语态由 "ser" + 过去分词 + "por" + 动作执行者构成：「la Sagrada Familia [fue] diseñada por Gaudí」（圣家堂由高迪设计）。过去分词要与主语的性、数一致（"diseñada" 是阴性，因为主语是 "la Sagrada Familia"）。', '"diseñada por el arquitecto" 是被动语态，它是怎么构成的？', array['ser/estar + 过去分词 + por + 执行者', '只有过去分词，没有助动词', '总是用动词 "hacer"'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'La ciudad de mis sueños' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"le gusta" — verbs like gustar', 'With "gustar" the grammatical subject is the thing that is liked ("salir a cenar tarde"), and the person appears as an indirect object ("le"). That is why Spanish says "le gusta salir", not "él gusta salir" — the verb agrees with what is liked, not with the person.', 'In "le gusta salir", what is the role of "le"?', array['Indirect object — the one who receives the liking, not the one acting', 'Subject of the sentence', 'An article'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'La ciudad de mis sueños' and b.sentence_index = 6 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« le gusta » — les verbes comme gustar', 'Avec « gustar », le sujet grammatical est la chose qui plaît (« salir a cenar tarde »), et la personne apparaît comme complément d''objet indirect (« le »). C''est pourquoi on dit « le gusta salir » (« sortir lui plaît »), et non « él gusta salir » : le verbe s''accorde avec ce qui plaît, pas avec la personne.', 'Dans « le gusta salir », quel est le rôle de « le » ?', array['Complément d''objet indirect — celui qui reçoit le plaisir, pas celui qui agit', 'Sujet de la phrase', 'Un article'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'La ciudad de mis sueños' and b.sentence_index = 6 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„le gusta“ — Verben wie gustar', 'Bei „gustar“ ist das grammatische Subjekt die Sache, die gefällt („salir a cenar tarde“), und die Person erscheint als indirektes Objekt („le“). Deshalb heißt es „le gusta salir“ („ihm gefällt es auszugehen“), nicht „él gusta salir“ — das Verb richtet sich nach dem, was gefällt, nicht nach der Person.', 'Welche Funktion hat „le“ in „le gusta salir“?', array['Indirektes Objekt — wer das Gefallen empfängt, nicht wer handelt', 'Subjekt des Satzes', 'Ein Artikel'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'La ciudad de mis sueños' and b.sentence_index = 6 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"le gusta" —— 类似 gustar 的动词', '使用 "gustar" 时，语法上的主语是“被喜欢的事物”（"salir a cenar tarde"），而人则作为间接宾语出现（"le"）。所以西班牙语说 "le gusta salir"（他喜欢出去），而不是 "él gusta salir"——动词与被喜欢的东西保持一致，而不是与人一致。', '在 "le gusta salir" 中，"le" 起什么作用？', array['间接宾语——接受“喜欢”的人，而不是执行动作的人', '句子的主语', '冠词'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'La ciudad de mis sueños' and b.sentence_index = 6 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"在学校工作" — 在 + place before the verb', 'In Chinese, the "at + place" phrase (在学校 = "at school") goes BEFORE the verb, the opposite of English ("works at school"). The literal order is "he at-school works".', 'Where does "在 + place" go relative to the verb in Chinese?', array['Before the verb, the opposite of English', 'After the verb, just like English', 'Always at the end of the whole sentence'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '我的家庭 — Mi familia' and b.sentence_index = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« 在学校工作 » — 在 + lieu avant le verbe', 'En chinois, le groupe « à + lieu » (在学校 = « à l''école ») se place AVANT le verbe, à l''inverse du français (« il travaille à l''école »). L''ordre littéral est « il à-l''école travaille ».', 'Où se place « 在 + lieu » par rapport au verbe en chinois ?', array['Avant le verbe, à l''inverse du français', 'Après le verbe, comme en français', 'Toujours à la fin de la phrase'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '我的家庭 — Mi familia' and b.sentence_index = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„在学校工作“ — 在 + Ort vor dem Verb', 'Im Chinesischen steht die Ortsangabe „在 + Ort“ (在学校 = „in der Schule“) VOR dem Verb, anders als im Deutschen („er arbeitet in der Schule“). Wörtlich lautet die Reihenfolge „er in-der-Schule arbeitet“.', 'Wo steht „在 + Ort“ im Chinesischen im Verhältnis zum Verb?', array['Vor dem Verb, anders als im Deutschen', 'Nach dem Verb, wie im Deutschen', 'Immer am Ende des ganzen Satzes'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '我的家庭 — Mi familia' and b.sentence_index = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"在学校工作" —— "在 + 地点" 放在动词前', '汉语里，“在 + 地点”（在学校）放在动词之前，例如“他在学校工作”，而不是放在动词之后。这是汉语语序的一个重要特点，学习者要特别留意。', '汉语中，“在 + 地点”和动词的位置关系是怎样的？', array['放在动词之前', '放在动词之后', '总是放在整句话的最后'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '我的家庭 — Mi familia' and b.sentence_index = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, 'Age without the verb "to be": "二十岁"', 'To give an age, Chinese does not use the verb "to be" (是): "哥哥今年二十岁" is literally "brother this-year twenty-years", with no verb between the subject and the age. Adding "是" here would sound unnatural.', '"哥哥今年二十岁" (my brother is 20) does not use the verb "to be" (是). Why?', array['Age in Chinese is expressed directly with number + 岁, with no verb', 'It is a common beginner mistake', '"是" is only dropped with animals'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '我的家庭 — Mi familia' and b.sentence_index = 4 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, 'L''âge sans le verbe « être » : « 二十岁 »', 'Pour donner l''âge, le chinois n''emploie pas le verbe « être » (是) : « 哥哥今年二十岁 » est littéralement « frère cette-année vingt-ans », sans aucun verbe entre le sujet et l''âge. Ajouter « 是 » sonnerait peu naturel.', '« 哥哥今年二十岁 » (mon frère a 20 ans) n''utilise pas le verbe « être » (是). Pourquoi ?', array['L''âge se dit directement avec nombre + 岁, sans verbe', 'C''est une erreur fréquente chez les débutants', 'On n''omet « 是 » qu''avec les animaux'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '我的家庭 — Mi familia' and b.sentence_index = 4 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, 'Das Alter ohne das Verb „sein“: „二十岁“', 'Um das Alter anzugeben, benutzt Chinesisch nicht das Verb „sein“ (是): „哥哥今年二十岁“ heißt wörtlich „Bruder dieses-Jahr zwanzig-Jahre“, ohne Verb zwischen Subjekt und Alter. „是“ hinzuzufügen würde unnatürlich klingen.', '„哥哥今年二十岁“ (mein Bruder ist 20) benutzt nicht das Verb „sein“ (是). Warum?', array['Das Alter wird direkt mit Zahl + 岁 ausgedrückt, ohne Verb', 'Das ist ein häufiger Anfängerfehler', '„是“ wird nur bei Tieren weggelassen'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '我的家庭 — Mi familia' and b.sentence_index = 4 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '表示年龄不用动词“是”："二十岁"', '表达年龄时，汉语不使用动词“是”：“哥哥今年二十岁”，主语和年龄之间没有任何动词。在这里加上“是”会显得不自然。', '“哥哥今年二十岁”没有用动词“是”，为什么？', array['汉语表达年龄时直接用“数字 + 岁”，不需要动词', '这是初学者常犯的错误', '只有说动物的年龄时才省略“是”'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '我的家庭 — Mi familia' and b.sentence_index = 4 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, 'Why "au marché" and not "à le marché"?', 'In French, the preposition "à" and the article "le" must contract into "au". They can never be written separately: "va au marché" (not "va à le marché"). It is a fixed rule, not a matter of style.', 'Why do we say "au marché" and not "à le marché"?', array['Because "à" + "le" always contract into "au"', 'Because "au" is the feminine form of "à"', 'Because it is a common mistake that is tolerated'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Le marché du samedi' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, 'Pourquoi « au marché » et pas « à le marché » ?', 'En français, la préposition « à » et l''article « le » se contractent obligatoirement en « au ». On ne peut jamais les écrire séparément : « va au marché » (et non « va à le marché »). C''est une règle fixe, pas un choix de style.', 'Pourquoi dit-on « au marché » et non « à le marché » ?', array['Parce que « à » + « le » se contractent toujours en « au »', 'Parce que « au » est la forme féminine de « à »', 'Parce que c''est une erreur courante qu''on tolère'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Le marché du samedi' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, 'Warum „au marché“ und nicht „à le marché“?', 'Im Französischen verschmelzen die Präposition „à“ und der Artikel „le“ zwingend zu „au“. Sie dürfen nie getrennt geschrieben werden: „va au marché“ (nicht „va à le marché“). Das ist eine feste Regel, keine Stilfrage.', 'Warum sagt man „au marché“ und nicht „à le marché“?', array['Weil „à“ + „le“ immer zu „au“ verschmelzen', 'Weil „au“ die feminine Form von „à“ ist', 'Weil es ein häufiger, geduldeter Fehler ist'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Le marché du samedi' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '为什么说 "au marché" 而不是 "à le marché"？', '在法语中，介词 "à" 和冠词 "le" 必须缩合成 "au"，永远不能分开写：说 "va au marché"，而不是 "va à le marché"。这是固定规则，不是风格选择。', '为什么说 "au marché"，而不说 "à le marché"？', array['因为 "à" + "le" 总是缩合成 "au"', '因为 "au" 是 "à" 的阴性形式', '因为这是一种常见且被容忍的错误'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Le marché du samedi' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"du pain" — the partitive article', '"Du" is the partitive article: it is used for an unspecified amount of something uncountable, like bread or cheese. It corresponds to English "some" ("some bread"), but French requires it where English often leaves it out ("buy bread").', 'What does "du" do in "du pain frais"?', array['Partitive article: an unspecified amount of something uncountable', 'Masculine singular definite article', 'Preposition of place'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Le marché du samedi' and b.sentence_index = 4 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« du pain » — l''article partitif', '« Du » est l''article partitif : il sert à parler d''une quantité indéterminée de quelque chose qui ne se compte pas, comme le pain ou le fromage. On ne peut pas l''omettre : « acheter du pain », et non « acheter pain ».', 'Quel rôle joue « du » dans « du pain frais » ?', array['Article partitif : une quantité indéterminée d''une chose non dénombrable', 'Article défini masculin singulier', 'Préposition de lieu'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Le marché du samedi' and b.sentence_index = 4 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„du pain“ — der Teilungsartikel', '„Du“ ist der Teilungsartikel (Partitiv): Er steht für eine unbestimmte Menge von etwas Unzählbarem, etwa Brot oder Käse. Im Deutschen steht dafür meist kein Artikel („Brot kaufen“), im Französischen ist er Pflicht: „acheter du pain“.', 'Welche Funktion hat „du“ in „du pain frais“?', array['Teilungsartikel: eine unbestimmte Menge von etwas Unzählbarem', 'Bestimmter Artikel, maskulin Singular', 'Ortspräposition'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Le marché du samedi' and b.sentence_index = 4 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"du pain" —— 部分冠词', '"Du" 是部分冠词：用来表示不可数事物（如面包、奶酪）的不确定数量，相当于汉语里的“一些”。法语里这个冠词不能省略：说 "acheter du pain"，而不是 "acheter pain"。', '在 "du pain frais" 中，"du" 起什么作用？', array['部分冠词：表示不可数事物的不确定数量', '阳性单数定冠词', '地点介词'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Le marché du samedi' and b.sentence_index = 4 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"s''il a une réservation" — the indirect question', 'In an indirect question (inside another sentence), French uses "si" instead of "est-ce que", and there is no inversion between subject and verb. "Il demande s''il a une réservation" means "he asks whether he has a reservation".', 'In "demande... s''il a une réservation", what marks it as an indirect question?', array['The use of "si" without subject-verb inversion', 'The use of "est-ce que"', 'Subject-verb inversion, as in a direct question'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Au restaurant' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« s''il a une réservation » — la question indirecte', 'Dans une question indirecte (à l''intérieur d''une autre phrase), le français emploie « si » à la place de « est-ce que », et il n''y a pas d''inversion entre le sujet et le verbe. « Il demande s''il a une réservation » exprime la question « A-t-il une réservation ? » rapportée.', 'Dans « demande... s''il a une réservation », qu''est-ce qui marque la question indirecte ?', array['L''emploi de « si » sans inversion sujet-verbe', 'L''emploi de « est-ce que »', 'L''inversion sujet-verbe, comme dans une question directe'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Au restaurant' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„s''il a une réservation“ — die indirekte Frage', 'In einer indirekten Frage (innerhalb eines anderen Satzes) benutzt das Französische „si“ statt „est-ce que“, und es gibt keine Inversion von Subjekt und Verb. „Il demande s''il a une réservation“ heißt „Er fragt, ob er eine Reservierung hat“.', 'Woran erkennt man in „demande... s''il a une réservation“ die indirekte Frage?', array['Am „si“ ohne Inversion von Subjekt und Verb', 'Am „est-ce que“', 'An der Inversion von Subjekt und Verb wie in einer direkten Frage'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Au restaurant' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"s''il a une réservation" —— 间接疑问句', '在间接疑问句（嵌套在另一个句子里）中，法语用 "si"（是否）代替 "est-ce que"，并且主语和动词不倒装。"Il demande s''il a une réservation" 意思是“他问自己是否有预订”。', '在 "demande... s''il a une réservation" 中，什么标志着这是间接疑问句？', array['使用 "si"，且主语和动词不倒装', '使用 "est-ce que"', '像直接疑问句那样主语和动词倒装'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Au restaurant' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"avant de choisir" — avant de + infinitive', '"Avant de" + infinitive indicates an action that comes before another, and it is only used when the subject of both actions is the same. It corresponds to English "before" + -ing: "avant de choisir" = "before choosing".', 'Why does "choisir" stay in the infinitive after "avant de"?', array['Because "avant de" is followed by an infinitive when the subject does not change', 'Because "avant de" is a verb tense in itself', 'Because "choisir" is an irregular verb'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Au restaurant' and b.sentence_index = 9 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« avant de choisir » — avant de + infinitif', '« Avant de » + infinitif indique une action antérieure à une autre, et ne s''emploie que lorsque le sujet des deux actions est le même. « Avant de choisir » = avant le moment où l''on choisit : le verbe reste à l''infinitif.', 'Pourquoi « choisir » reste-t-il à l''infinitif après « avant de » ?', array['Parce que « avant de » est suivi d''un infinitif quand le sujet ne change pas', 'Parce que « avant de » est un temps verbal à lui seul', 'Parce que « choisir » est un verbe irrégulier'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Au restaurant' and b.sentence_index = 9 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„avant de choisir“ — avant de + Infinitiv', '„Avant de“ + Infinitiv bezeichnet eine Handlung, die vor einer anderen liegt, und steht nur, wenn beide Handlungen dasselbe Subjekt haben. Es entspricht dem deutschen „bevor … zu“ bzw. „vor dem …“: „avant de choisir“ = „bevor man wählt“.', 'Warum bleibt „choisir“ nach „avant de“ im Infinitiv?', array['Weil auf „avant de“ ein Infinitiv folgt, wenn das Subjekt gleich bleibt', 'Weil „avant de“ selbst eine Zeitform ist', 'Weil „choisir“ ein unregelmäßiges Verb ist'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Au restaurant' and b.sentence_index = 9 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"avant de choisir" —— avant de + 不定式', '"Avant de" + 不定式表示先于另一个动作发生的动作，并且只在两个动作的主语相同时使用。相当于汉语的“在……之前”：“avant de choisir”就是“在选择之前”。', '为什么 "choisir" 在 "avant de" 之后保持不定式？', array['因为主语不变时，"avant de" 后面接不定式', '因为 "avant de" 本身就是一种时态', '因为 "choisir" 是不规则动词'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Au restaurant' and b.sentence_index = 9 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"Bien que l''anglais reste" — bien que + subjunctive', '"Bien que" (although) always requires the subjunctive in the clause it introduces, even when the fact is real, as here, where English being indispensable is a fact. It is one of the most frequent concessive conjunctions in formal argumentative writing.', 'Why is "reste" in the subjunctive after "bien que"?', array['Because "bien que" always requires the subjunctive in its clause', 'Because "reste" is misspelled', 'Because the subjunctive is only used to express doubt'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Faut-il apprendre plusieurs langues étrangères ?' and b.sentence_index = 8 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« Bien que l''anglais reste » — bien que + subjonctif', '« Bien que » exige toujours le subjonctif dans la proposition qu''il introduit, même quand le fait est réel, comme ici où l''indispensabilité de l''anglais est un fait. C''est l''une des conjonctions de concession les plus fréquentes dans le registre argumentatif soutenu.', 'Pourquoi « reste » est-il au subjonctif après « bien que » ?', array['Parce que « bien que » exige toujours le subjonctif dans sa proposition', 'Parce que « reste » est mal orthographié', 'Parce que le subjonctif ne sert qu''à exprimer le doute'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Faut-il apprendre plusieurs langues étrangères ?' and b.sentence_index = 8 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„Bien que l''anglais reste“ — bien que + Subjonctif', '„Bien que“ (obwohl) verlangt im eingeleiteten Nebensatz immer den Subjonctif, selbst wenn die Tatsache real ist wie hier, wo Englisch tatsächlich unverzichtbar bleibt. Es ist eine der häufigsten konzessiven Konjunktionen im formellen, argumentativen Stil.', 'Warum steht „reste“ nach „bien que“ im Subjonctif?', array['Weil „bien que“ in seinem Nebensatz immer den Subjonctif verlangt', 'Weil „reste“ falsch geschrieben ist', 'Weil der Subjonctif nur Zweifel ausdrückt'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Faut-il apprendre plusieurs langues étrangères ?' and b.sentence_index = 8 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"Bien que l''anglais reste" —— bien que + 虚拟式', '"Bien que"（尽管）所引导的从句中总是要用虚拟式，即使所说的是事实，比如这里“英语依然不可或缺”就是事实。它是正式议论文体中最常见的让步连词之一。', '为什么 "bien que" 之后 "reste" 要用虚拟式？', array['因为 "bien que" 引导的从句总是要求虚拟式', '因为 "reste" 拼写错误', '因为虚拟式只用来表示怀疑'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Faut-il apprendre plusieurs langues étrangères ?' and b.sentence_index = 8 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"il conviendrait que" — conditional + subjunctive', '"Il conviendrait que" combines an impersonal conditional ("it would be advisable") with the subjunctive in the subordinate clause ("investissent"). This combination is typical of formal argumentative writing to present a hypothetical, nuanced recommendation.', '"il conviendrait que les systèmes... investissent" combines:', array['An impersonal conditional + subjunctive in the subordinate clause', 'Two verbs in the indicative', 'An imperative + infinitive'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Faut-il apprendre plusieurs langues étrangères ?' and b.sentence_index = 10 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« il conviendrait que » — conditionnel + subjonctif', '« Il conviendrait que » associe un conditionnel impersonnel à un subjonctif dans la subordonnée (« investissent »). Cette combinaison est typique du registre argumentatif soutenu pour formuler une recommandation hypothétique et nuancée.', '« il conviendrait que les systèmes... investissent » associe :', array['Un conditionnel impersonnel + un subjonctif dans la subordonnée', 'Deux verbes à l''indicatif', 'Un impératif + un infinitif'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Faut-il apprendre plusieurs langues étrangères ?' and b.sentence_index = 10 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„il conviendrait que“ — Konditional + Subjonctif', '„Il conviendrait que“ verbindet ein unpersönliches Konditional („es wäre angebracht“) mit dem Subjonctif im Nebensatz („investissent“). Diese Kombination ist typisch für den formellen argumentativen Stil, um eine hypothetische, abgewogene Empfehlung auszusprechen.', '„il conviendrait que les systèmes... investissent“ verbindet:', array['Ein unpersönliches Konditional + Subjonctif im Nebensatz', 'Zwei Verben im Indikativ', 'Einen Imperativ + Infinitiv'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Faut-il apprendre plusieurs langues étrangères ?' and b.sentence_index = 10 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"il conviendrait que" —— 条件式 + 虚拟式', '"Il conviendrait que"（宜于、最好是）把无人称的条件式和从句中的虚拟式（"investissent"）结合起来。这种组合在正式议论文体中很典型，用来提出带有假设意味、措辞委婉的建议。', '"il conviendrait que les systèmes... investissent" 结合了：', array['无人称条件式 + 从句中的虚拟式', '两个陈述式动词', '命令式 + 不定式'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Faut-il apprendre plusieurs langues étrangères ?' and b.sentence_index = 10 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"Am Nachmittag gehen sie" — the V2 rule', 'When a German sentence starts with an element that is not the subject (here "Am Nachmittag"), the conjugated verb still takes the second position and the subject comes after it: "Am Nachmittag gehen sie zurück". This is the V2 rule, central to German syntax.', 'In "Am Nachmittag gehen sie zurück zum Auto", why does "gehen" come before "sie"?', array['Because the conjugated verb always takes the second position (V2 rule)', 'Because it is a question', 'Because "gehen" is a modal verb'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Ein Ausflug in die Berge' and b.sentence_index = 9 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« Am Nachmittag gehen sie » — la règle V2', 'Quand une phrase allemande commence par un élément qui n''est pas le sujet (ici « Am Nachmittag »), le verbe conjugué reste en deuxième position et le sujet passe après : « Am Nachmittag gehen sie zurück ». C''est la règle V2, centrale dans la syntaxe allemande.', 'Dans « Am Nachmittag gehen sie zurück zum Auto », pourquoi « gehen » est-il avant « sie » ?', array['Parce que le verbe conjugué occupe toujours la deuxième position (règle V2)', 'Parce que c''est une question', 'Parce que « gehen » est un verbe modal'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Ein Ausflug in die Berge' and b.sentence_index = 9 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„Am Nachmittag gehen sie“ — die V2-Regel', 'Beginnt ein deutscher Satz mit einem Element, das nicht das Subjekt ist (hier „Am Nachmittag“), bleibt das konjugierte Verb trotzdem an zweiter Stelle, und das Subjekt folgt danach: „Am Nachmittag gehen sie zurück“. Das ist die V2-Regel, zentral für die deutsche Satzstellung.', 'Warum steht in „Am Nachmittag gehen sie zurück zum Auto“ „gehen“ vor „sie“?', array['Weil das konjugierte Verb immer an zweiter Stelle steht (V2-Regel)', 'Weil es eine Frage ist', 'Weil „gehen“ ein Modalverb ist'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Ein Ausflug in die Berge' and b.sentence_index = 9 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"Am Nachmittag gehen sie" —— V2 规则', '当德语句子以非主语成分开头时（这里是 "Am Nachmittag"），变位动词仍然占据第二位，主语排在它后面：「Am Nachmittag gehen sie zurück」。这就是 V2 规则，是德语句法的核心。', '在 "Am Nachmittag gehen sie zurück zum Auto" 中，为什么 "gehen" 在 "sie" 前面？', array['因为变位动词总是占据第二位（V2 规则）', '因为这是一个疑问句', '因为 "gehen" 是情态动词'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Ein Ausflug in die Berge' and b.sentence_index = 9 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"Brot und Käse" without an article', 'In German, uncountable nouns used in a general sense, such as "Brot" (bread) or "Käse" (cheese), take no article. English works the same way ("bread and cheese"), while French and Spanish usually add one ("le pain", "el queso").', 'Why do "Brot" and "Käse" have no article in "Sie essen Brot und Käse"?', array['Because they are uncountable nouns used in a general sense', 'Because they are plural', 'Because they are proper names'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Ein Ausflug in die Berge' and b.sentence_index = 7 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« Brot und Käse » sans article', 'En allemand, les noms non dénombrables employés au sens général, comme « Brot » (pain) ou « Käse » (fromage), n''ont pas d''article. C''est différent du français, où l''on dirait souvent « le pain, le fromage » ou « du pain et du fromage ».', 'Pourquoi « Brot » et « Käse » n''ont-ils pas d''article dans « Sie essen Brot und Käse » ?', array['Parce que ce sont des noms non dénombrables employés au sens général', 'Parce qu''ils sont au pluriel', 'Parce que ce sont des noms propres'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Ein Ausflug in die Berge' and b.sentence_index = 7 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„Brot und Käse“ ohne Artikel', 'Nicht zählbare Nomen, die im allgemeinen Sinn gebraucht werden, wie „Brot“ oder „Käse“, stehen im Deutschen ohne Artikel: „Sie essen Brot und Käse“. Dieser Nullartikel ist im Plural und bei Stoffnamen ganz normal.', 'Warum haben „Brot“ und „Käse“ in „Sie essen Brot und Käse“ keinen Artikel?', array['Weil es nicht zählbare Nomen im allgemeinen Sinn sind', 'Weil sie im Plural stehen', 'Weil es Eigennamen sind'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Ein Ausflug in die Berge' and b.sentence_index = 7 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '不带冠词的 "Brot und Käse"', '在德语中，泛指的不可数名词，例如 "Brot"（面包）和 "Käse"（奶酪），不带冠词：「Sie essen Brot und Käse」（他们吃面包和奶酪）。这和汉语不需要冠词的习惯相近，却和法语、西班牙语常加冠词不同。', '在 "Sie essen Brot und Käse" 中，为什么 "Brot" 和 "Käse" 不带冠词？', array['因为它们是泛指的不可数名词', '因为它们是复数', '因为它们是专有名词'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Ein Ausflug in die Berge' and b.sentence_index = 7 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"weil sie... hat" — the verb at the end', 'The conjunction "weil" (because) sends the conjugated verb to the end of the subordinate clause: "weil sie seit drei Tagen Kopfschmerzen hat". Also, "seit" (for/since) always takes the dative and expresses an action that continues into the present.', 'In a subordinate clause introduced by "weil", where does the conjugated verb go?', array['At the end of the subordinate clause', 'In second position, as in a main clause', 'At the beginning of the subordinate clause'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Beim Arzt' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« weil sie... hat » — le verbe à la fin', 'La conjonction « weil » (parce que) rejette le verbe conjugué à la fin de la subordonnée : « weil sie seit drei Tagen Kopfschmerzen hat ». De plus, « seit » (depuis) se construit toujours avec le datif et exprime une action qui se poursuit dans le présent.', 'Dans une subordonnée introduite par « weil », où se place le verbe conjugué ?', array['À la fin de la subordonnée', 'En deuxième position, comme dans une principale', 'Au début de la subordonnée'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Beim Arzt' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„weil sie... hat“ — das Verb am Ende', 'Die Konjunktion „weil“ schickt das konjugierte Verb ans Ende des Nebensatzes: „weil sie seit drei Tagen Kopfschmerzen hat“. Außerdem verlangt „seit“ immer den Dativ und drückt eine Handlung aus, die bis in die Gegenwart andauert.', 'Wo steht in einem Nebensatz mit „weil“ das konjugierte Verb?', array['Am Ende des Nebensatzes', 'An zweiter Stelle wie im Hauptsatz', 'Am Anfang des Nebensatzes'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Beim Arzt' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"weil sie... hat" —— 动词放句末', '连词 "weil"（因为）会把变位动词推到从句末尾：「weil sie seit drei Tagen Kopfschmerzen hat」。另外，"seit"（自从）后面总是接第三格，表示持续到现在的动作。', '在由 "weil" 引导的从句中，变位动词放在哪里？', array['放在从句末尾', '放在第二位，像主句那样', '放在从句开头'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Beim Arzt' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"empfiehlt... zu trinken" — zu + infinitive', 'Verbs like "empfehlen" (to recommend) are followed by a construction with "zu" + infinitive when the subject does not change. Here three infinitives with "zu" are chained: "zu trinken", "zu machen", "zu gehen".', 'What structure follows "empfiehlt ihr" to give the three pieces of advice?', array['zu + infinitive', 'dass + conjugated verb', 'the direct imperative'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Beim Arzt' and b.sentence_index = 7 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« empfiehlt... zu trinken » — zu + infinitif', 'Des verbes comme « empfehlen » (recommander) sont suivis d''une construction avec « zu » + infinitif lorsque le sujet ne change pas. Ici, trois infinitifs avec « zu » s''enchaînent : « zu trinken », « zu machen », « zu gehen ».', 'Quelle structure suit « empfiehlt ihr » pour donner les trois conseils ?', array['zu + infinitif', 'dass + verbe conjugué', 'l''impératif direct'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Beim Arzt' and b.sentence_index = 7 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„empfiehlt... zu trinken“ — zu + Infinitiv', 'Auf Verben wie „empfehlen“ folgt eine Konstruktion mit „zu“ + Infinitiv, wenn das Subjekt gleich bleibt. Hier sind drei Infinitive mit „zu“ aneinandergereiht: „zu trinken“, „zu machen“, „zu gehen“.', 'Welche Struktur folgt auf „empfiehlt ihr“, um die drei Ratschläge zu geben?', array['zu + Infinitiv', 'dass + konjugiertes Verb', 'der direkte Imperativ'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Beim Arzt' and b.sentence_index = 7 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"empfiehlt... zu trinken" —— zu + 不定式', '像 "empfehlen"（建议）这样的动词，当主语不变时，后面接 "zu" + 不定式的结构。这里连续出现了三个带 "zu" 的不定式："zu trinken"、"zu machen"、"zu gehen"。', '在 "empfiehlt ihr" 之后，用什么结构来给出这三条建议？', array['zu + 不定式', 'dass + 变位动词', '直接用命令式'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Beim Arzt' and b.sentence_index = 7 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"wurde eingeführt" — passive voice in the past', '"Wurde eingeführt" is the passive voice in the simple past (Präteritum Passiv): "werden" conjugated in the past + past participle. It is used to focus attention on the action (the introduction of the system) rather than on who carried it out.', '"Das System wurde... eingeführt" is an example of:', array['Passive voice in the past (werden + past participle)', 'Active voice in the present', 'Subjunctive I (indirect speech)'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Die Mülltrennung in Deutschland' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« wurde eingeführt » — voix passive au prétérit', '« Wurde eingeführt » est la voix passive au prétérit (Präteritum Passiv) : « werden » conjugué au prétérit + participe passé. On l''emploie pour centrer l''attention sur l''action (l''introduction du système) plutôt que sur celui qui l''a accomplie.', '« Das System wurde... eingeführt » est un exemple de :', array['Voix passive au prétérit (werden + participe passé)', 'Voix active au présent', 'Subjonctif I (discours indirect)'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Die Mülltrennung in Deutschland' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„wurde eingeführt“ — Passiv im Präteritum', '„Wurde eingeführt“ ist das Passiv im Präteritum (Präteritum Passiv): „werden“ im Präteritum + Partizip II. Es lenkt die Aufmerksamkeit auf die Handlung (die Einführung des Systems) statt darauf, wer sie ausgeführt hat.', '„Das System wurde... eingeführt“ ist ein Beispiel für:', array['Passiv im Präteritum (werden + Partizip II)', 'Aktiv im Präsens', 'Konjunktiv I (indirekte Rede)'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Die Mülltrennung in Deutschland' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"wurde eingeführt" —— 过去时被动语态', '"Wurde eingeführt" 是过去时的被动语态（Präteritum Passiv）："werden" 的过去式 + 第二分词。它用来把注意力集中在动作本身（系统的引入），而不是执行者上。', '"Das System wurde... eingeführt" 属于：', array['过去时被动语态（werden + 第二分词）', '现在时主动语态', '虚拟式一式（间接引语）'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Die Mülltrennung in Deutschland' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"hat sich... erhöht" — reflexive verb', '"Sich erhöhen" is a reflexive verb: the rate "raises itself", it does not raise something else. Note also that "dass" sends the conjugated verb ("wird") to the end of its clause, even inside a sentence already introduced by "auch wenn".', 'What kind of verb is "sich erhöhen" in "die Recyclingquote hat sich... erhöht"?', array['A reflexive verb', 'A modal verb', 'A separable verb'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Die Mülltrennung in Deutschland' and b.sentence_index = 4 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« hat sich... erhöht » — verbe réfléchi', '« Sich erhöhen » est un verbe pronominal réfléchi : le taux « s''élève » lui-même, il n''élève pas autre chose. Notez aussi que « dass » rejette le verbe conjugué (« wird ») à la fin de sa proposition, même à l''intérieur d''une phrase déjà introduite par « auch wenn ».', 'Quel type de verbe est « sich erhöhen » dans « die Recyclingquote hat sich... erhöht » ?', array['Un verbe pronominal (réfléchi)', 'Un verbe modal', 'Un verbe à particule séparable'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Die Mülltrennung in Deutschland' and b.sentence_index = 4 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„hat sich... erhöht“ — reflexives Verb', '„Sich erhöhen“ ist ein reflexives Verb: Die Quote „erhöht sich“ selbst, sie erhöht nicht etwas anderes. Beachte auch, dass „dass“ das konjugierte Verb („wird“) ans Ende seines Satzes schickt, selbst innerhalb eines Satzes, der schon mit „auch wenn“ eingeleitet wurde.', 'Was für ein Verb ist „sich erhöhen“ in „die Recyclingquote hat sich... erhöht“?', array['Ein reflexives Verb', 'Ein Modalverb', 'Ein trennbares Verb'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Die Mülltrennung in Deutschland' and b.sentence_index = 4 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"hat sich... erhöht" —— 反身动词', '"Sich erhöhen" 是反身动词：回收率是“自己提高了”，而不是提高了别的东西。另外请注意，"dass" 会把变位动词（"wird"）推到自己从句的末尾，即使这个从句本身已嵌在由 "auch wenn" 引导的句子里。', '在 "die Recyclingquote hat sich... erhöht" 中，"sich erhöhen" 是哪种动词？', array['反身动词', '情态动词', '可分动词'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Die Mülltrennung in Deutschland' and b.sentence_index = 4 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"would like to" — a polite way to ask', '"Would like to" is a polite way of saying "want to", widely used to ask for things courteously. Here it also appears in indirect speech ("Laura says she would like..."), without quotation marks or a question mark.', 'Why is "would like to book" used instead of "want to book"?', array['It is a more polite, courteous way to ask for something', 'It is in the past tense', 'It is a direct order'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Booking a Hotel Room' and b.sentence_index = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« would like to » — une façon polie de demander', '« Would like to » est une manière courtoise de dire « want to », très utilisée pour demander poliment quelque chose. Ici, elle apparaît aussi au style indirect (« Laura says she would like... »), sans guillemets ni point d''interrogation. Elle correspond à « je voudrais » en français.', 'Pourquoi emploie-t-on « would like to book » plutôt que « want to book » ?', array['C''est une façon plus polie de demander quelque chose', 'C''est au temps passé', 'C''est un ordre direct'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Booking a Hotel Room' and b.sentence_index = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„would like to“ — eine höfliche Art zu fragen', '„Would like to“ ist eine höfliche Art, „want to“ zu sagen, und wird oft benutzt, um etwas freundlich zu erbitten. Es entspricht dem deutschen „ich möchte“. Hier steht es außerdem in indirekter Rede („Laura says she would like...“), ohne Anführungszeichen und Fragezeichen.', 'Warum steht „would like to book“ statt „want to book“?', array['Es ist eine höflichere Art, um etwas zu bitten', 'Es steht in der Vergangenheit', 'Es ist ein direkter Befehl'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Booking a Hotel Room' and b.sentence_index = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"would like to" —— 礼貌的请求方式', '"Would like to" 是 "want to" 的礼貌说法，常用来客气地提出请求，相当于汉语的“想要……”“我想……”。这里它还出现在间接引语中（"Laura says she would like..."），没有引号，也没有问号。', '为什么用 "would like to book" 而不用 "want to book"？', array['这是更礼貌、更客气的请求方式', '它是过去时', '它是直接命令'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Booking a Hotel Room' and b.sentence_index = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"breakfast included" — participle as a reduced phrase', '"Breakfast included" is a reduced form of "with breakfast included", with no conjugated verb. These constructions with a past participle are very common in English for giving information briefly.', '"breakfast included" is a reduced form of:', array['"with breakfast included" (the breakfast is included)', '"the breakfast was included yesterday"', 'a question about breakfast'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Booking a Hotel Room' and b.sentence_index = 6 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« breakfast included » — participe en proposition réduite', '« Breakfast included » est une forme réduite de « with breakfast included » (« petit-déjeuner compris »), sans verbe conjugué. Ces constructions avec un participe passé sont très courantes en anglais pour donner une information de façon brève.', '« breakfast included » est une forme réduite de :', array['« with breakfast included » (le petit-déjeuner est compris)', '« the breakfast was included yesterday »', 'une question sur le petit-déjeuner'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Booking a Hotel Room' and b.sentence_index = 6 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„breakfast included“ — Partizip als verkürzte Wendung', '„Breakfast included“ ist eine verkürzte Form von „with breakfast included“ („Frühstück inklusive“), ohne konjugiertes Verb. Solche Konstruktionen mit Partizip II sind im Englischen sehr häufig, um Informationen knapp zu geben.', '„breakfast included“ ist eine verkürzte Form von:', array['„with breakfast included“ (das Frühstück ist inbegriffen)', '„the breakfast was included yesterday“', 'eine Frage zum Frühstück'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Booking a Hotel Room' and b.sentence_index = 6 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"breakfast included" —— 过去分词构成的省略结构', '"Breakfast included" 是 "with breakfast included"（含早餐）的省略形式，没有变位动词。这种带过去分词的结构在英语中非常常见，用来简洁地提供信息。', '"breakfast included" 是下面哪一句的省略形式？', array['"with breakfast included"（含早餐）', '"the breakfast was included yesterday"', '一个关于早餐的问句'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Booking a Hotel Room' and b.sentence_index = 6 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"while" as a contrast connector', 'In this sentence, "while" does not mean "during the time that", but introduces a contrast between two opposing opinions, equivalent to "whereas". It is a typical connector in English opinion texts.', 'In "some people think this..., while others believe...", "while" works as:', array['A contrast connector (whereas)', 'A time connector (during)', 'A conditional conjunction (if)'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Should Schools Teach Coding?' and b.sentence_index = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« while » comme connecteur d''opposition', 'Dans cette phrase, « while » ne signifie pas « pendant que » au sens temporel, mais introduit un contraste entre deux opinions opposées, comme « alors que » en français. C''est un connecteur typique des textes d''opinion en anglais.', 'Dans « some people think this..., while others believe... », « while » fonctionne comme :', array['Connecteur d''opposition (alors que)', 'Connecteur de temps (pendant)', 'Conjonction conditionnelle (si)'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Should Schools Teach Coding?' and b.sentence_index = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„while“ als Gegensatz-Konnektor', 'In diesem Satz bedeutet „while“ nicht „während“ im zeitlichen Sinn, sondern leitet einen Gegensatz zwischen zwei entgegengesetzten Meinungen ein, wie „wohingegen“. Es ist ein typischer Konnektor in englischen Meinungstexten.', 'In „some people think this..., while others believe...“ funktioniert „while“ als:', array['Gegensatz-Konnektor (wohingegen)', 'Zeit-Konnektor (während)', 'Konditionale Konjunktion (wenn)'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Should Schools Teach Coding?' and b.sentence_index = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"while" 作为对比连接词', '在这个句子里，"while" 不是表示时间的“当……时”，而是引出两种相反观点之间的对比，相当于“而”“然而”。这是英语观点类文章中典型的连接词。', '在 "some people think this..., while others believe..." 中，"while" 的作用是：', array['对比连接词（而）', '时间连接词（在……期间）', '条件连词（如果）'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Should Schools Teach Coding?' and b.sentence_index = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"should not force" — recommendation, not prohibition', '"Should" expresses a recommendation or a moral obligation, different from "must", which expresses a strict obligation. "Should not force" means "ought not to force": it is a suggestion about what would be right to do, not a legal prohibition.', '"schools should not force children" expresses...', array['A recommendation, not an absolute prohibition', 'A strict legal obligation', 'An action that already happened in the past'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Should Schools Teach Coding?' and b.sentence_index = 5 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« should not force » — recommandation, pas interdiction', '« Should » exprime une recommandation ou une obligation morale, à la différence de « must », qui exprime une obligation stricte. « Should not force » signifie « ne devraient pas forcer » : c''est une suggestion sur ce qu''il serait juste de faire, pas une interdiction légale.', '« schools should not force children » exprime...', array['Une recommandation, pas une interdiction absolue', 'Une obligation légale stricte', 'Une action déjà accomplie dans le passé'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Should Schools Teach Coding?' and b.sentence_index = 5 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„should not force“ — Empfehlung, kein Verbot', '„Should“ drückt eine Empfehlung oder moralische Verpflichtung aus, anders als „must“, das eine strenge Pflicht ausdrückt. „Should not force“ heißt „sollten nicht zwingen“: Es ist ein Vorschlag, was richtig wäre, kein gesetzliches Verbot.', '„schools should not force children“ drückt aus...', array['Eine Empfehlung, kein absolutes Verbot', 'Eine strenge gesetzliche Pflicht', 'Eine Handlung, die schon in der Vergangenheit geschah'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Should Schools Teach Coding?' and b.sentence_index = 5 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"should not force" —— 建议，而非禁止', '"Should" 表示建议或道德上的责任，不同于表示严格义务的 "must"。"Should not force" 的意思是“不应该强迫”：这是对怎样做才合适的建议，而不是法律上的禁令。', '"schools should not force children" 表达的是……', array['一种建议，而不是绝对的禁止', '严格的法律义务', '一件已经发生在过去的事'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Should Schools Teach Coding?' and b.sentence_index = 5 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"in which" — relative with a preposition', '"In which" is a relative pronoun with a preposition, typical of the formal written register, meaning "where / in the course of which". It appears twice here to explain each method of processing coffee.', 'Why is "in which" used in "the washed method, in which the fruit is removed..."?', array['It is a relative with a preposition, typical of the formal register', 'It is an indirect question', 'It is a special passive construction'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'How Coffee Reaches Your Cup' and b.sentence_index = 4 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« in which » — relatif avec préposition', '« In which » est un pronom relatif accompagné d''une préposition, typique du registre écrit soutenu, équivalent à « dans lequel / dans laquelle ». Il apparaît deux fois ici pour expliquer chaque méthode de traitement du café.', 'Pourquoi emploie-t-on « in which » dans « the washed method, in which the fruit is removed... » ?', array['C''est un relatif avec préposition, propre au registre soutenu', 'C''est une question indirecte', 'C''est une construction passive particulière'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'How Coffee Reaches Your Cup' and b.sentence_index = 4 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„in which“ — Relativ mit Präposition', '„In which“ ist ein Relativpronomen mit Präposition, typisch für die formelle Schriftsprache, entsprechend dem deutschen „in dem / bei dem“. Es erscheint hier zweimal, um jedes Verarbeitungsverfahren des Kaffees zu erklären.', 'Warum steht „in which“ in „the washed method, in which the fruit is removed...“?', array['Es ist ein Relativ mit Präposition, typisch für die formelle Sprache', 'Es ist eine indirekte Frage', 'Es ist eine besondere Passivkonstruktion'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'How Coffee Reaches Your Cup' and b.sentence_index = 4 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"in which" —— 带介词的关系代词', '"In which" 是带介词的关系代词，是正式书面语的典型用法，相当于“在其中”“在这种方法中”。这里出现了两次，用来解释咖啡的每一种加工方法。', '在 "the washed method, in which the fruit is removed..." 中，为什么用 "in which"？', array['它是带介词的关系代词，属于正式语体', '它是间接疑问句', '它是一种特殊的被动结构'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'How Coffee Reaches Your Cup' and b.sentence_index = 4 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"a burnt, bitter one" — "one" to avoid repetition', '"One" replaces "cup" to avoid repeating it: "a burnt, bitter one" is equivalent to "a burnt, bitter cup". It is a very common device in English to avoid repeating a noun already mentioned in the sentence.', 'In "a burnt, bitter one", what does "one" replace?', array['"cup", to avoid repeating it', 'Coffee in general, as a concept', '"roasting"'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'How Coffee Reaches Your Cup' and b.sentence_index = 9 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« a burnt, bitter one » — « one » pour éviter la répétition', '« One » remplace « cup » pour éviter de le répéter : « a burnt, bitter one » équivaut à « a burnt, bitter cup » (« une tasse brûlée et amère »). C''est un procédé très courant en anglais pour ne pas répéter un nom déjà mentionné dans la phrase.', 'Dans « a burnt, bitter one », que remplace « one » ?', array['« cup », pour éviter de le répéter', 'Le café en général, en tant que concept', '« roasting »'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'How Coffee Reaches Your Cup' and b.sentence_index = 9 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„a burnt, bitter one“ — „one“ vermeidet Wiederholung', '„One“ ersetzt „cup“, um die Wiederholung zu vermeiden: „a burnt, bitter one“ entspricht „a burnt, bitter cup“ („eine verbrannte, bittere Tasse“). Das ist im Englischen ein sehr gängiges Mittel, ein bereits genanntes Nomen nicht zu wiederholen.', 'Wofür steht „one“ in „a burnt, bitter one“?', array['Für „cup“, um die Wiederholung zu vermeiden', 'Für Kaffee im Allgemeinen, als Begriff', 'Für „roasting“'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'How Coffee Reaches Your Cup' and b.sentence_index = 9 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"a burnt, bitter one" —— 用 "one" 避免重复', '"One" 代替 "cup"，以避免重复：「a burnt, bitter one」等于 "a burnt, bitter cup"（一杯烧焦的、苦涩的咖啡）。英语里常用这种方式避免重复句中已经出现过的名词。', '在 "a burnt, bitter one" 中，"one" 代替的是什么？', array['"cup"，为了避免重复', '泛指的咖啡这个概念', '"roasting"'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'How Coffee Reaches Your Cup' and b.sentence_index = 9 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"hace mucho sol" — impersonal weather constructions', 'In Spanish, the weather is described with impersonal constructions with "hacer" ("hace sol", "hace calor"), with no explicit grammatical subject. "Hace mucho sol" literally means "it makes a lot of sun".', 'Why does "hace mucho sol" have no explicit subject?', array['Because it is an impersonal construction typical for talking about the weather', 'Because a word is missing from the sentence', '"Sol" is the subject of the sentence'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Un día en la playa' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« hace mucho sol » — constructions impersonnelles de la météo', 'En espagnol, la météo se décrit avec des constructions impersonnelles avec « hacer » (« hace sol », « hace calor »), sans sujet grammatical explicite, comme « il fait beau » en français. « Hace mucho sol » signifie littéralement « il fait beaucoup de soleil ».', 'Pourquoi « hace mucho sol » n''a-t-il pas de sujet explicite ?', array['Parce que c''est une construction impersonnelle typique pour parler de la météo', 'Parce qu''il manque un mot dans la phrase', '« Sol » est le sujet de la phrase'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Un día en la playa' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„hace mucho sol“ — unpersönliche Wetterkonstruktionen', 'Im Spanischen wird das Wetter mit unpersönlichen Konstruktionen mit „hacer“ beschrieben („hace sol“, „hace calor“), ohne ausdrückliches grammatisches Subjekt. „Hace mucho sol“ heißt wörtlich „es macht viel Sonne“, also „es ist sehr sonnig“.', 'Warum hat „hace mucho sol“ kein ausdrückliches Subjekt?', array['Weil es eine unpersönliche Konstruktion ist, die typisch fürs Wetter ist', 'Weil im Satz ein Wort fehlt', '„Sol“ ist das Subjekt des Satzes'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Un día en la playa' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"hace mucho sol" —— 描述天气的无人称结构', '西班牙语用 "hacer" 的无人称结构来描述天气（"hace sol"、"hace calor"），没有明确的语法主语。"Hace mucho sol" 字面意思是“做了很多太阳”，也就是“太阳很大”。', '为什么 "hace mucho sol" 没有明确的主语？', array['因为这是谈论天气时典型的无人称结构', '因为句子里漏了一个词', '"sol" 是句子的主语'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Un día en la playa' and b.sentence_index = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"se pone naranja" — ponerse + adjective', '"Ponerse" + adjective describes a change of state, not a permanent characteristic: the sky changes color at that moment. It differs from "ser" or "estar", which would describe a fixed quality or a more stable situation.', '"el cielo se pone naranja y rosa" describes...', array['A change of state that happens at that moment', 'A fixed, permanent characteristic of the sky', 'An action that ended a long time ago'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Un día en la playa' and b.sentence_index = 8 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« se pone naranja » — ponerse + adjectif', '« Ponerse » + adjectif décrit un changement d''état, pas une caractéristique permanente : le ciel change de couleur à ce moment-là. C''est différent de « ser » ou « estar », qui décriraient une qualité fixe ou une situation plus stable.', '« el cielo se pone naranja y rosa » décrit...', array['Un changement d''état qui se produit à ce moment-là', 'Une caractéristique fixe et permanente du ciel', 'Une action terminée il y a longtemps'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Un día en la playa' and b.sentence_index = 8 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„se pone naranja“ — ponerse + Adjektiv', '„Ponerse“ + Adjektiv beschreibt eine Zustandsveränderung, keine dauerhafte Eigenschaft: Der Himmel ändert in diesem Moment seine Farbe. Das unterscheidet es von „ser“ oder „estar“, die eine feste Eigenschaft oder eine stabilere Situation beschreiben würden.', '„el cielo se pone naranja y rosa“ beschreibt...', array['Eine Zustandsveränderung, die in diesem Moment geschieht', 'Eine feste, dauerhafte Eigenschaft des Himmels', 'Eine Handlung, die schon lange vorbei ist'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Un día en la playa' and b.sentence_index = 8 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"se pone naranja" —— ponerse + 形容词', '"Ponerse" + 形容词描述状态的变化，而不是永久的特征：天空在那一刻改变了颜色。它不同于 "ser" 或 "estar"，后两者描述的是固定的性质或较稳定的状态。', '"el cielo se pone naranja y rosa" 描述的是……', array['在那一刻发生的状态变化', '天空固定不变的永久特征', '很久以前就已结束的动作'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'Un día en la playa' and b.sentence_index = 8 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"para evitar que entraran" — purpose + subjunctive', '"Para evitar que" introduces a negative purpose and requires the subjunctive in the subordinate clause ("entraran"), because it is about a hypothetical action that one wants to prevent, not a fact confirmed as real.', 'Why is "entraran" in the subjunctive after "para evitar que"?', array['Because purpose conjunctions with "que" require the subjunctive', 'Because it describes a past, certain fact', 'Because "evitar" always requires an infinitive'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'El tapeo: una tradición española' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« para evitar que entraran » — but + subjonctif', '« Para evitar que » introduit un but négatif et exige le subjonctif dans la subordonnée (« entraran »), car il s''agit d''une action hypothétique que l''on veut empêcher, et non d''un fait constaté comme réel. Comme en français : « pour éviter qu''ils n''entrent ».', 'Pourquoi « entraran » est-il au subjonctif après « para evitar que » ?', array['Parce que les conjonctions de but avec « que » exigent le subjonctif', 'Parce qu''il décrit un fait passé et certain', 'Parce que « evitar » est toujours suivi d''un infinitif'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'El tapeo: una tradición española' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„para evitar que entraran“ — Zweck + Subjuntivo', '„Para evitar que“ leitet einen negativen Zweck ein und verlangt im Nebensatz den Subjuntivo („entraran“), weil es um eine hypothetische Handlung geht, die man verhindern will, nicht um eine als real festgestellte Tatsache. Ähnlich wie im Deutschen: „um zu vermeiden, dass sie eintreten“.', 'Warum steht „entraran“ nach „para evitar que“ im Subjuntivo?', array['Weil Finalkonjunktionen mit „que“ den Subjuntivo verlangen', 'Weil es eine vergangene, sichere Tatsache beschreibt', 'Weil „evitar“ immer einen Infinitiv verlangt'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'El tapeo: una tradición española' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"para evitar que entraran" —— 目的 + 虚拟式', '"Para evitar que"（为了避免）引出一个否定的目的，从句中要用虚拟式（"entraran"），因为这是一个想要阻止的假设性动作，而不是已被确认的事实。', '为什么 "para evitar que" 之后 "entraran" 要用虚拟式？', array['因为带 "que" 的目的连词要求虚拟式', '因为它描述的是过去已确定的事实', '因为 "evitar" 后面总是必须接不定式'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'El tapeo: una tradición española' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"suelen moverse" — soler + infinitive', '"Soler" + infinitive expresses a habitual action: "suelen moverse" means "they usually move". The gerund that follows, "probando", indicates an action simultaneous with the main one, without needing another conjugated verb.', '"los grupos suelen moverse de un local a otro" expresses...', array['A habitual action, something that normally happens', 'A strict obligation', 'A single action that happened only once'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'El tapeo: una tradición española' and b.sentence_index = 6 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« suelen moverse » — soler + infinitif', '« Soler » + infinitif exprime une action habituelle : « suelen moverse » signifie « ils ont l''habitude de se déplacer ». Le gérondif qui suit, « probando », indique une action simultanée à l''action principale, sans avoir besoin d''un autre verbe conjugué.', '« los grupos suelen moverse de un local a otro » exprime...', array['Une action habituelle, quelque chose qui arrive normalement', 'Une obligation stricte', 'Une action unique qui n''a eu lieu qu''une fois'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'El tapeo: una tradición española' and b.sentence_index = 6 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„suelen moverse“ — soler + Infinitiv', '„Soler“ + Infinitiv drückt eine gewohnheitsmäßige Handlung aus: „suelen moverse“ heißt „sie bewegen sich gewöhnlich“. Das folgende Gerundium „probando“ bezeichnet eine Handlung, die gleichzeitig mit der Haupthandlung abläuft, ohne ein weiteres konjugiertes Verb zu brauchen.', '„los grupos suelen moverse de un local a otro“ drückt aus...', array['Eine gewohnheitsmäßige Handlung, etwas, das normalerweise geschieht', 'Eine strenge Pflicht', 'Eine einmalige Handlung'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'El tapeo: una tradición española' and b.sentence_index = 6 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"suelen moverse" —— soler + 不定式', '"Soler" + 不定式表示习惯性的动作："suelen moverse" 的意思是“他们通常会走动”。后面的副动词 "probando" 表示与主要动作同时发生的动作，不需要另一个变位动词。', '"los grupos suelen moverse de un local a otro" 表达的是……', array['习惯性的动作，通常会发生的事', '严格的义务', '只发生过一次的动作'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'El tapeo: una tradición española' and b.sentence_index = 6 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"reducir el debate... resulta simplista" — infinitive as subject', 'In Spanish, an infinitive can function as the subject of a sentence, just like a noun: "reducir el debate a una simple dicotomía... resulta excesivamente simplista" amounts to "that reduction is overly simplistic". English does this with the -ing form ("reducing the debate...").', 'In this sentence, "reducir el debate a una simple dicotomía" works as:', array['The subject of the sentence (a nominalized infinitive)', 'The direct object of the verb', 'A command or instruction'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'El teletrabajo, ¿libertad o aislamiento?' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« reducir el debate... resulta simplista » — infinitif sujet', 'En espagnol, un infinitif peut fonctionner comme sujet de la phrase, tout comme un nom : « reducir el debate a una simple dicotomía... resulta excesivamente simplista » équivaut à « cette réduction est excessivement simpliste ». Le français fait de même : « réduire le débat à... est simpliste ».', 'Dans cette phrase, « reducir el debate a una simple dicotomía » fonctionne comme :', array['Le sujet de la phrase (infinitif substantivé)', 'Le complément d''objet direct du verbe', 'Un ordre ou une instruction'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'El teletrabajo, ¿libertad o aislamiento?' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„reducir el debate... resulta simplista“ — Infinitiv als Subjekt', 'Im Spanischen kann ein Infinitiv wie ein Nomen als Subjekt des Satzes fungieren: „reducir el debate a una simple dicotomía... resulta excesivamente simplista“ entspricht „diese Verkürzung ist übertrieben vereinfachend“. Im Deutschen geht das auch: „Die Debatte zu verkürzen, ist zu einfach.“', 'In diesem Satz fungiert „reducir el debate a una simple dicotomía“ als:', array['Subjekt des Satzes (substantivierter Infinitiv)', 'Direktes Objekt des Verbs', 'Ein Befehl oder eine Anweisung'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'El teletrabajo, ¿libertad o aislamiento?' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"reducir el debate... resulta simplista" —— 不定式作主语', '在西班牙语中，不定式可以像名词一样充当句子的主语："reducir el debate a una simple dicotomía... resulta excesivamente simplista" 相当于“这种简化过于简单化了”。汉语里也可以说“把争论简化成非此即彼，未免太简单了”。', '在这个句子中，"reducir el debate a una simple dicotomía" 充当：', array['句子的主语（名词化的不定式）', '动词的直接宾语', '一条命令或指示'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'El teletrabajo, ¿libertad o aislamiento?' and b.sentence_index = 3 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"no creo que sea" — negated opinion + subjunctive', 'Verbs of opinion in the negative, such as "no creo que", require the subjunctive in the subordinate clause ("sea"), because they deny the certainty of what is stated. By contrast, "creo que" in the affirmative takes the indicative ("es").', 'Why is "sea" in the subjunctive after "no creo que"?', array['Because negating a verb of opinion requires the subjunctive', 'Because "malo" is an irregular adjective', 'Because the whole sentence is a question'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'El teletrabajo, ¿libertad o aislamiento?' and b.sentence_index = 7 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« no creo que sea » — opinion niée + subjonctif', 'Les verbes d''opinion à la forme négative, comme « no creo que », exigent le subjonctif dans la subordonnée (« sea »), car ils nient la certitude de ce qui est affirmé. En revanche, « creo que » à la forme affirmative prendrait l''indicatif (« es »). Même logique qu''en français : « je ne crois pas que ce soit ».', 'Pourquoi « sea » est-il au subjonctif après « no creo que » ?', array['Parce que la négation d''un verbe d''opinion exige le subjonctif', 'Parce que « malo » est un adjectif irrégulier', 'Parce que toute la phrase est une question'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'El teletrabajo, ¿libertad o aislamiento?' and b.sentence_index = 7 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„no creo que sea“ — verneinte Meinung + Subjuntivo', 'Meinungsverben in der Verneinung, wie „no creo que“, verlangen im Nebensatz den Subjuntivo („sea“), weil sie die Gewissheit des Gesagten verneinen. Dagegen steht nach bejahtem „creo que“ der Indikativ („es“).', 'Warum steht „sea“ nach „no creo que“ im Subjuntivo?', array['Weil die Verneinung eines Meinungsverbs den Subjuntivo verlangt', 'Weil „malo“ ein unregelmäßiges Adjektiv ist', 'Weil der ganze Satz eine Frage ist'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'El teletrabajo, ¿libertad o aislamiento?' and b.sentence_index = 7 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"no creo que sea" —— 否定的看法 + 虚拟式', '否定形式的表示看法的动词，例如 "no creo que"（我不认为），要求从句使用虚拟式（"sea"），因为它否定了所述内容的确定性。相反，肯定形式的 "creo que"（我认为）后面用陈述式（"es"）。', '为什么 "no creo que" 之后 "sea" 要用虚拟式？', array['因为对表示看法的动词进行否定，要求使用虚拟式', '因为 "malo" 是不规则形容词', '因为整个句子是疑问句'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = 'El teletrabajo, ¿libertad o aislamiento?' and b.sentence_index = 7 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"一支笔" — measure words', 'In Chinese, between a number and a noun there almost always has to be an appropriate measure word (量词): "一支笔" (a pen, measure word 支) or "一本本子" (a notebook, measure word 本). You cannot simply say "一笔".', 'Why does "一支笔" need the word "支" between the number and "笔"?', array['Because in Chinese, numbers always need a measure word before the noun', 'Because "支" means "pen"', 'Because "支" is an adjective describing color'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '在商店' and b.sentence_index = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« 一支笔 » — les classificateurs numéraux', 'En chinois, entre un nombre et un nom, il faut presque toujours un classificateur (量词) approprié : « 一支笔 » (un stylo, classificateur 支) ou « 一本本子 » (un cahier, classificateur 本). On ne peut pas dire simplement « 一笔 ».', 'Pourquoi « 一支笔 » a-t-il besoin du mot « 支 » entre le nombre et « 笔 » ?', array['Parce qu''en chinois les nombres ont toujours besoin d''un classificateur devant le nom', 'Parce que « 支 » signifie « stylo »', 'Parce que « 支 » est un adjectif qui décrit la couleur'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '在商店' and b.sentence_index = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„一支笔“ — Zählwörter', 'Im Chinesischen muss zwischen einer Zahl und einem Nomen fast immer ein passendes Zählwort (量词) stehen: „一支笔“ (ein Stift, Zählwort 支) oder „一本本子“ (ein Heft, Zählwort 本). Man kann nicht einfach „一笔“ sagen.', 'Warum braucht „一支笔“ das Wort „支“ zwischen der Zahl und „笔“?', array['Weil im Chinesischen Zahlen vor dem Nomen immer ein Zählwort brauchen', 'Weil „支“ „Stift“ bedeutet', 'Weil „支“ ein Adjektiv ist, das die Farbe beschreibt'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '在商店' and b.sentence_index = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"一支笔" —— 量词', '汉语里，数词和名词之间几乎总要有一个合适的量词：“一支笔”（量词是“支”）、“一本本子”（量词是“本”）。不能只说“一笔”。', '为什么“一支笔”在数字和“笔”之间需要“支”这个字？', array['因为汉语的数词在名词前总是需要量词', '因为“支”的意思是“笔”', '因为“支”是描述颜色的形容词'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '在商店' and b.sentence_index = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"本子的价钱" — possessive 的', '"的" connects one noun to another to indicate possession or an attribute, like "''s" or "of" in English: "本子的价钱" means "the price of the notebook" (literally "notebook-的-price"). The possessor always comes before "的".', 'In "本子的价钱" (the price of the notebook), what does "的" do?', array['It marks possession/attribute, like "of" or "''s"', 'It is a verb meaning "to have"', 'It is a measure word'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '在商店' and b.sentence_index = 5 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« 本子的价钱 » — le 的 possessif', '« 的 » relie un nom à un autre pour indiquer la possession ou un attribut, comme « de » en français : « 本子的价钱 » signifie « le prix du cahier » (littéralement « cahier-的-prix »). Le possesseur se place toujours avant « 的 ».', 'Dans « 本子的价钱 » (le prix du cahier), quel rôle joue « 的 » ?', array['Il marque la possession ou l''attribut, comme « de »', 'C''est un verbe qui signifie « avoir »', 'C''est un classificateur numéral'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '在商店' and b.sentence_index = 5 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„本子的价钱“ — possessives 的', '„的“ verbindet ein Nomen mit einem anderen, um Besitz oder eine Eigenschaft auszudrücken, wie das deutsche Genitiv bzw. „von“: „本子的价钱“ heißt „der Preis des Heftes“ (wörtlich „Heft-的-Preis“). Der Besitzer steht immer vor „的“.', 'Welche Funktion hat „的“ in „本子的价钱“ (der Preis des Heftes)?', array['Es markiert Besitz bzw. Zugehörigkeit, wie „von“ oder der Genitiv', 'Es ist ein Verb mit der Bedeutung „haben“', 'Es ist ein Zählwort'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '在商店' and b.sentence_index = 5 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"本子的价钱" —— 表示领属的“的”', '“的”连接两个名词，表示领属或修饰关系：“本子的价钱”就是“本子的价格”。所有者总是放在“的”之前。', '在“本子的价钱”中，“的”起什么作用？', array['表示领属或修饰关系', '它是表示“拥有”的动词', '它是量词'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '在商店' and b.sentence_index = 5 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"放开了手" — 了 for a completed action', '"了" right after the verb (放开了) marks that the action is completed: he let go of the hand. In contrast, "还在往前骑" uses "在" before the verb to indicate an ongoing action: he was still pedaling forward at that very moment.', 'What does "了" indicate in "爸爸悄悄地放开了手"?', array['That the action is completed (he let go of the hand)', 'That the action is habitual and repeated every day', 'That the action has not happened yet'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '第一次骑自行车' and b.sentence_index = 6 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« 放开了手 » — 了 de l''action accomplie', '« 了 » juste après le verbe (放开了) marque que l''action est accomplie : il a lâché la main. En revanche, « 还在往前骑 » emploie « 在 » avant le verbe pour indiquer une action en cours : il pédalait encore vers l''avant à ce moment précis.', 'Qu''indique « 了 » dans « 爸爸悄悄地放开了手 » ?', array['Que l''action est accomplie (il a lâché la main)', 'Que l''action est habituelle et se répète tous les jours', 'Que l''action n''a pas encore eu lieu'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '第一次骑自行车' and b.sentence_index = 6 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„放开了手“ — 了 für eine abgeschlossene Handlung', '„了“ direkt nach dem Verb (放开了) markiert, dass die Handlung abgeschlossen ist: Er hat die Hand losgelassen. Dagegen verwendet „还在往前骑“ das „在“ vor dem Verb, um eine laufende Handlung anzuzeigen: Er fuhr genau in diesem Moment noch weiter nach vorn.', 'Was zeigt „了“ in „爸爸悄悄地放开了手“ an?', array['Dass die Handlung abgeschlossen ist (er hat die Hand losgelassen)', 'Dass die Handlung gewohnheitsmäßig ist und sich täglich wiederholt', 'Dass die Handlung noch nicht stattgefunden hat'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '第一次骑自行车' and b.sentence_index = 6 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"放开了手" —— 表示动作完成的“了”', '紧跟在动词后面的“了”（放开了）表示动作已经完成：爸爸松开了手。相比之下，“还在往前骑”在动词前用“在”，表示动作正在进行：那一刻他还在往前骑。', '在“爸爸悄悄地放开了手”中，“了”表示什么？', array['动作已经完成（松开了手）', '动作是习惯性的，每天都会重复', '动作还没有发生'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '第一次骑自行车' and b.sentence_index = 6 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"学会" — resultative compound verb', '"学会" is a resultative compound verb: "学" (to study/learn) + "会" (to know how to, as an achieved result). Together they mean "to learn until mastering it", unlike "学" alone, which indicates the process without guaranteeing the result.', 'What does "会" add to the verb "学" in the word "学会"?', array['It shows that the learning reached an achieved result (he now knows how)', 'It shows that he has just started learning something new', 'It is a measure word'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '第一次骑自行车' and b.sentence_index = 8 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« 学会 » — verbe composé de résultat', '« 学会 » est un verbe composé de résultat : « 学 » (étudier/apprendre) + « 会 » (savoir faire, comme résultat atteint). Ensemble, ils signifient « apprendre jusqu''à maîtriser », à la différence de « 学 » seul, qui indique le processus sans garantir le résultat.', 'Qu''ajoute « 会 » au verbe « 学 » dans le mot « 学会 » ?', array['Il indique que l''apprentissage a abouti (il sait désormais le faire)', 'Il indique qu''il vient de commencer à apprendre quelque chose de nouveau', 'C''est un classificateur numéral'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '第一次骑自行车' and b.sentence_index = 8 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„学会“ — Resultativverb', '„学会“ ist ein zusammengesetztes Resultativverb: „学“ (lernen/studieren) + „会“ (können, als erreichtes Ergebnis). Zusammen bedeuten sie „so lange lernen, bis man es kann“, im Gegensatz zu „学“ allein, das den Prozess ohne Ergebnisgarantie bezeichnet.', 'Was fügt „会“ dem Verb „学“ im Wort „学会“ hinzu?', array['Es zeigt, dass das Lernen zu einem Ergebnis geführt hat (er kann es jetzt)', 'Es zeigt, dass er gerade erst angefangen hat, etwas Neues zu lernen', 'Es ist ein Zählwort'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '第一次骑自行车' and b.sentence_index = 8 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"学会" —— 结果补语式复合动词', '“学会”是表示结果的复合动词：“学”（学习）+“会”（掌握、能做，作为达成的结果）。合起来表示“学到掌握为止”，而单用“学”只说明过程，不保证结果。', '在“学会”这个词中，“会”给动词“学”增加了什么？', array['表示学习达到了结果（现在已经会了）', '表示刚开始学一样新东西', '它是量词'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '第一次骑自行车' and b.sentence_index = 8 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"如果...那..." — conditional structure', '"如果...那..." forms a conditional structure (if..., then...), very common in Chinese to express a hypothesis and its consequence. Here "那" works as "then", not as the demonstrative pronoun "that".', 'In this sentence, what function does "那" have before "手机就变成了"?', array['It introduces the consequence of a condition (then)', 'It is a demonstrative pronoun (that)', 'It is a measure word'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '手机应该怎么用？' and b.sentence_index = 4 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« 如果...那... » — structure conditionnelle', '« 如果...那... » forme une structure conditionnelle (si..., alors...), très courante en chinois pour exprimer une hypothèse et sa conséquence. Ici « 那 » fonctionne comme « alors », et non comme le pronom démonstratif « ce/cela ».', 'Dans cette phrase, quelle fonction a « 那 » avant « 手机就变成了 » ?', array['Il introduit la conséquence d''une condition (alors)', 'C''est un pronom démonstratif (ce/cela)', 'C''est un classificateur numéral'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '手机应该怎么用？' and b.sentence_index = 4 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„如果...那...“ — Konditionalstruktur', '„如果...那...“ bildet eine Konditionalstruktur (wenn..., dann...), im Chinesischen sehr häufig, um eine Annahme und ihre Folge auszudrücken. Hier funktioniert „那“ als „dann“, nicht als Demonstrativpronomen „jenes“.', 'Welche Funktion hat „那“ in diesem Satz vor „手机就变成了“?', array['Es leitet die Folge einer Bedingung ein (dann)', 'Es ist ein Demonstrativpronomen (jenes)', 'Es ist ein Zählwort'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '手机应该怎么用？' and b.sentence_index = 4 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"如果...那..." —— 条件复句', '“如果……那……”构成条件复句（如果……那么……），汉语里很常用，用来表达假设及其结果。这里的“那”相当于“那么”，而不是指示代词“那个”。', '在这个句子里，“手机就变成了”前面的“那”起什么作用？', array['引出条件的结果（那么）', '它是指示代词（那个）', '它是量词'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '手机应该怎么用？' and b.sentence_index = 4 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"用手机一个小时" — the duration complement', '"一个小时" (one hour) is placed after the verb phrase "用手机" to indicate how long the action lasts, a typical Chinese duration complement. Its position is much stricter than in English, where "for an hour" can float to the start or end of the sentence.', 'Where is "一个小时" (one hour) placed relative to the verb to indicate how long the action lasts?', array['After the verb, as a duration complement', 'Always before the verb', 'At the beginning of the whole sentence'], b.quiz_correct_index, 'en'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '手机应该怎么用？' and b.sentence_index = 8 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'en');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '« 用手机一个小时 » — le complément de durée', '« 一个小时 » (une heure) se place après le groupe verbal « 用手机 » pour indiquer la durée de l''action : c''est le complément de durée typique du chinois. Sa position est bien plus stricte qu''en français, où « pendant une heure » peut se déplacer en début ou en fin de phrase.', 'Où se place « 一个小时 » (une heure) par rapport au verbe pour indiquer la durée de l''action ?', array['Après le verbe, comme complément de durée', 'Toujours avant le verbe', 'Au début de toute la phrase'], b.quiz_correct_index, 'fr'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '手机应该怎么用？' and b.sentence_index = 8 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'fr');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '„用手机一个小时“ — die Dauerergänzung', '„一个小时“ (eine Stunde) steht nach der Verbgruppe „用手机“, um die Dauer der Handlung anzugeben — eine typisch chinesische Dauerergänzung. Ihre Stellung ist viel strenger als im Deutschen, wo „eine Stunde lang“ an den Satzanfang oder ans Satzende wandern kann.', 'Wo steht „一个小时“ (eine Stunde) im Verhältnis zum Verb, um die Dauer der Handlung anzugeben?', array['Nach dem Verb, als Dauerergänzung', 'Immer vor dem Verb', 'Am Anfang des ganzen Satzes'], b.quiz_correct_index, 'de'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '手机应该怎么用？' and b.sentence_index = 8 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'de');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select b.text_id, b.sentence_index, b.language, '"用手机一个小时" —— 时量补语', '“一个小时”放在动词短语“用手机”之后，表示动作持续的时间，这就是汉语典型的时量补语。它的位置比较固定，不能随意挪到别处。', '要表示动作持续了多久，“一个小时”应放在动词的什么位置？', array['放在动词之后，作时量补语', '总是放在动词之前', '放在整句话的开头'], b.quiz_correct_index, 'zh'
from grammar_points b join texts t on t.id = b.text_id
where t.title = '手机应该怎么用？' and b.sentence_index = 8 and b.explanation_lang = 'es'
  and not exists (select 1 from grammar_points x where x.text_id = b.text_id and x.sentence_index = b.sentence_index and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What did the picture the narrator saw in the book about the Primeval Forest show?', array['A boa constrictor swallowing a wild beast', 'A lion hunting', 'An elephant in the jungle'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le Petit Prince — Chapitre I' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Que représentait l''image que le narrateur a vue dans le livre sur la Forêt Vierge ?', array['Un boa constricteur qui avale un fauve', 'Un lion en train de chasser', 'Un éléphant dans la jungle'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le Petit Prince — Chapitre I' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was zeigte das Bild, das der Erzähler in dem Buch über den Urwald sah?', array['Eine Boa constrictor, die ein Raubtier verschlingt', 'Einen jagenden Löwen', 'Einen Elefanten im Dschungel'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le Petit Prince — Chapitre I' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '叙述者在那本关于原始森林的书里看到的图画画的是什么？', array['一条巨蟒正在吞下一只猛兽', '一头狮子在捕猎', '一头大象在丛林里'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le Petit Prince — Chapitre I' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'According to the book, what do boas do after swallowing their prey?', array['They sleep for six months, unable to move', 'They throw it up immediately', 'They run very fast'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le Petit Prince — Chapitre I' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Selon le livre, que font les boas après avoir avalé leur proie ?', array['Ils dorment six mois sans pouvoir bouger', 'Ils la vomissent aussitôt', 'Ils courent très vite'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le Petit Prince — Chapitre I' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was tun die Boas laut dem Buch, nachdem sie ihre Beute verschlungen haben?', array['Sie schlafen sechs Monate, ohne sich bewegen zu können', 'Sie erbrechen sie sofort', 'Sie rennen sehr schnell'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le Petit Prince — Chapitre I' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '书上说，巨蟒吞下猎物之后会怎么样？', array['睡上六个月，动弹不得', '马上把猎物吐出来', '跑得飞快'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le Petit Prince — Chapitre I' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'How old was the narrator when he first saw this picture?', array['Six years old', 'Ten years old', 'Three years old'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le Petit Prince — Chapitre I' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Quel âge avait le narrateur quand il a vu cette image pour la première fois ?', array['Six ans', 'Dix ans', 'Trois ans'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le Petit Prince — Chapitre I' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Wie alt war der Erzähler, als er dieses Bild zum ersten Mal sah?', array['Sechs Jahre', 'Zehn Jahre', 'Drei Jahre'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le Petit Prince — Chapitre I' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '叙述者第一次看到这幅图画时几岁？', array['六岁', '十岁', '三岁'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le Petit Prince — Chapitre I' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What time does the person get up every morning?', array['At seven', 'At eight', 'At six'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Mein Tag — Ein einfacher Text' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'À quelle heure la personne se lève-t-elle chaque matin ?', array['À sept heures', 'À huit heures', 'À six heures'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Mein Tag — Ein einfacher Text' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Um wie viel Uhr steht die Person jeden Morgen auf?', array['Um sieben Uhr', 'Um acht Uhr', 'Um sechs Uhr'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Mein Tag — Ein einfacher Text' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '这个人每天早上几点起床？', array['七点', '八点', '六点'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Mein Tag — Ein einfacher Text' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What does the person have for breakfast?', array['Bread with butter and coffee', 'Cereal with milk', 'Eggs and juice'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Mein Tag — Ein einfacher Text' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Que mange la personne au petit-déjeuner ?', array['Du pain avec du beurre et du café', 'Des céréales avec du lait', 'Des œufs et du jus'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Mein Tag — Ein einfacher Text' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was isst die Person zum Frühstück?', array['Brot mit Butter und Kaffee', 'Müsli mit Milch', 'Eier und Saft'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Mein Tag — Ein einfacher Text' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '这个人早餐吃什么？', array['面包配黄油和咖啡', '麦片配牛奶', '鸡蛋和果汁'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Mein Tag — Ein einfacher Text' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'How does the person get to work?', array['By bus', 'On foot', 'By bicycle'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Mein Tag — Ein einfacher Text' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Comment la personne se rend-elle au travail ?', array['En bus', 'À pied', 'À vélo'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Mein Tag — Ein einfacher Text' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Wie kommt die Person zur Arbeit?', array['Mit dem Bus', 'Zu Fuß', 'Mit dem Fahrrad'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Mein Tag — Ein einfacher Text' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '这个人怎么去上班？', array['坐公交车', '走路', '骑自行车'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Mein Tag — Ein einfacher Text' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What does Anna do with the ball at the park?', array['She throws it to the dog', 'She loses it', 'She puts it in her bag'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'A Day at the Park' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Que fait Anna avec la balle au parc ?', array['Elle la lance au chien', 'Elle la perd', 'Elle la range dans son sac'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'A Day at the Park' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was macht Anna im Park mit dem Ball?', array['Sie wirft ihn dem Hund zu', 'Sie verliert ihn', 'Sie steckt ihn in ihre Tasche'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'A Day at the Park' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '安娜在公园里怎么玩那个球？', array['把球扔给小狗', '把球弄丢了', '把球放进包里'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'A Day at the Park' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'How long do they stay at the park?', array['Two hours', 'Half an hour', 'All day'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'A Day at the Park' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Combien de temps restent-ils au parc ?', array['Deux heures', 'Une demi-heure', 'Toute la journée'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'A Day at the Park' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Wie lange bleiben sie im Park?', array['Zwei Stunden', 'Eine halbe Stunde', 'Den ganzen Tag'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'A Day at the Park' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '他们在公园里待了多久？', array['两个小时', '半个小时', '一整天'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'A Day at the Park' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What does Anna do when she gets home, before the dog sleeps?', array['She gives the dog water and food', 'She gives it a bath', 'She leaves it outside'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'A Day at the Park' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Que fait Anna en rentrant à la maison, avant que le chien dorme ?', array['Elle donne de l''eau et à manger au chien', 'Elle lui donne un bain', 'Elle le laisse dehors'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'A Day at the Park' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was macht Anna, wenn sie nach Hause kommt, bevor der Hund schläft?', array['Sie gibt dem Hund Wasser und Futter', 'Sie badet ihn', 'Sie lässt ihn draußen'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'A Day at the Park' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '安娜到家后，在小狗睡觉之前做了什么？', array['给小狗喂水和吃的', '给小狗洗澡', '把小狗留在门外'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'A Day at the Park' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Who designed the Sagrada Familia?', array['Antoni Gaudí', 'Pablo Picasso', 'Salvador Dalí'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'La ciudad de mis sueños' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Qui a conçu la Sagrada Familia ?', array['Antoni Gaudí', 'Pablo Picasso', 'Salvador Dalí'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'La ciudad de mis sueños' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Wer hat die Sagrada Família entworfen?', array['Antoni Gaudí', 'Pablo Picasso', 'Salvador Dalí'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'La ciudad de mis sueños' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '圣家堂是谁设计的？', array['安东尼·高迪', '巴勃罗·毕加索', '萨尔瓦多·达利'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'La ciudad de mis sueños' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'At what time do people in Barcelona usually go out for dinner?', array['At nine or ten at night', 'At six in the evening', 'At noon'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'La ciudad de mis sueños' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'À quelle heure les gens de Barcelone sortent-ils généralement dîner ?', array['À neuf ou dix heures du soir', 'À six heures du soir', 'À midi'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'La ciudad de mis sueños' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Um wie viel Uhr gehen die Menschen in Barcelona üblicherweise zum Abendessen aus?', array['Um neun oder zehn Uhr abends', 'Um sechs Uhr abends', 'Mittags'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'La ciudad de mis sueños' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '巴塞罗那人通常几点出去吃晚饭？', array['晚上九点或十点', '傍晚六点', '中午'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'La ciudad de mis sueños' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What is the old neighborhood with narrow streets called?', array['The Gothic Quarter', 'The Eixample', 'La Barceloneta'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'La ciudad de mis sueños' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Comment s''appelle le vieux quartier aux rues étroites ?', array['Le Quartier gothique', 'L''Eixample', 'La Barceloneta'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'La ciudad de mis sueños' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Wie heißt das alte Viertel mit den engen Gassen?', array['Das Gotische Viertel', 'Der Eixample', 'La Barceloneta'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'La ciudad de mis sueños' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '那个街道狭窄的老城区叫什么名字？', array['哥特区', '扩建区（Eixample）', '巴塞罗内塔（La Barceloneta）'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'La ciudad de mis sueños' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What is the father of the family''s job?', array['He is a teacher', 'He is a doctor', 'He is an engineer'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '我的家庭 — Mi familia' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Quel est le métier du père de la famille ?', array['Il est professeur', 'Il est médecin', 'Il est ingénieur'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '我的家庭 — Mi familia' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was macht der Vater der Familie beruflich?', array['Er ist Lehrer', 'Er ist Arzt', 'Er ist Ingenieur'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '我的家庭 — Mi familia' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '这家的爸爸是做什么工作的？', array['老师', '医生', '工程师'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '我的家庭 — Mi familia' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What is the family''s cat called?', array['小白 (Xiǎobái)', '小黑 (Xiǎohēi)', '咪咪 (Mīmī)'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '我的家庭 — Mi familia' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Comment s''appelle le chat de la famille ?', array['小白 (Xiǎobái)', '小黑 (Xiǎohēi)', '咪咪 (Mīmī)'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '我的家庭 — Mi familia' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Wie heißt die Katze der Familie?', array['小白 (Xiǎobái)', '小黑 (Xiǎohēi)', '咪咪 (Mīmī)'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '我的家庭 — Mi familia' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '这家的猫叫什么名字？', array['小白 (Xiǎobái)', '小黑 (Xiǎohēi)', '咪咪 (Mīmī)'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '我的家庭 — Mi familia' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What does the family do on weekends?', array['They stroll in the park or watch movies at home', 'They travel abroad', 'They work all day'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '我的家庭 — Mi familia' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Que fait la famille le week-end ?', array['Elle se promène au parc ou regarde des films à la maison', 'Elle part en voyage à l''étranger', 'Elle travaille toute la journée'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '我的家庭 — Mi familia' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was macht die Familie am Wochenende?', array['Sie spaziert im Park oder sieht zu Hause Filme', 'Sie reist ins Ausland', 'Sie arbeitet den ganzen Tag'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '我的家庭 — Mi familia' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '这家人周末做什么？', array['在公园散步或在家看电影', '出国旅行', '一整天都在工作'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '我的家庭 — Mi familia' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Who does Julie go to the market with?', array['With her mother', 'With her father', 'With her grandmother'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le marché du samedi' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Avec qui Julie va-t-elle au marché ?', array['Avec sa mère', 'Avec son père', 'Avec sa grand-mère'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le marché du samedi' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Mit wem geht Julie auf den Markt?', array['Mit ihrer Mutter', 'Mit ihrem Vater', 'Mit ihrer Großmutter'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le marché du samedi' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '朱莉和谁一起去集市？', array['和妈妈', '和爸爸', '和奶奶'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le marché du samedi' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What does Julie''s mother buy at the market?', array['Fresh bread and cheese', 'Meat and fish', 'Shoes'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le marché du samedi' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Qu''achète la mère de Julie au marché ?', array['Du pain frais et du fromage', 'De la viande et du poisson', 'Des chaussures'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le marché du samedi' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was kauft Julies Mutter auf dem Markt?', array['Frisches Brot und Käse', 'Fleisch und Fisch', 'Schuhe'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le marché du samedi' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '朱莉的妈妈在集市上买了什么？', array['新鲜的面包和奶酪', '肉和鱼', '鞋子'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le marché du samedi' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What do Julie and her mother do after the market?', array['They drink a hot chocolate at a café', 'They go to the cinema', 'They go straight home without stopping'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le marché du samedi' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Que font Julie et sa mère après le marché ?', array['Elles boivent un chocolat chaud dans un café', 'Elles vont au cinéma', 'Elles rentrent directement à la maison sans s''arrêter'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le marché du samedi' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was machen Julie und ihre Mutter nach dem Markt?', array['Sie trinken in einem Café eine heiße Schokolade', 'Sie gehen ins Kino', 'Sie gehen ohne Halt direkt nach Hause'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le marché du samedi' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '逛完集市后，朱莉和妈妈做了什么？', array['在咖啡馆喝了一杯热巧克力', '去看电影', '没有停留，直接回家'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Le marché du samedi' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Au nom de qui est la réservation ?', array['Dupont', 'Martin', 'Lefèvre'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Au restaurant' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Au nom de qui est la réservation ?', array['Dupont', 'Martin', 'Lefèvre'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Au restaurant' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Au nom de qui est la réservation ?', array['Dupont', 'Martin', 'Lefèvre'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Au restaurant' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Au nom de qui est la réservation ?', array['Dupont', 'Martin', 'Lefèvre'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Au restaurant' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Qu''est-ce que le serveur recommande comme entrée ?', array['La soupe à l''oignon', 'La salade verte', 'Les escargots'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Au restaurant' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Qu''est-ce que le serveur recommande comme entrée ?', array['La soupe à l''oignon', 'La salade verte', 'Les escargots'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Au restaurant' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Qu''est-ce que le serveur recommande comme entrée ?', array['La soupe à l''oignon', 'La salade verte', 'Les escargots'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Au restaurant' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Qu''est-ce que le serveur recommande comme entrée ?', array['La soupe à l''oignon', 'La salade verte', 'Les escargots'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Au restaurant' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Que choisissent-ils comme dessert ?', array['Une tarte aux pommes', 'Une glace au chocolat', 'Rien, ils n''ont pas de dessert'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Au restaurant' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Que choisissent-ils comme dessert ?', array['Une tarte aux pommes', 'Une glace au chocolat', 'Rien, ils n''ont pas de dessert'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Au restaurant' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Que choisissent-ils comme dessert ?', array['Une tarte aux pommes', 'Une glace au chocolat', 'Rien, ils n''ont pas de dessert'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Au restaurant' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Que choisissent-ils comme dessert ?', array['Une tarte aux pommes', 'Une glace au chocolat', 'Rien, ils n''ont pas de dessert'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Au restaurant' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Selon l''auteur, qu''est-ce qu''apprendre une langue permet, au-delà de la communication ?', array['S''ouvrir à une culture et à une autre manière de penser', 'Gagner plus d''argent immédiatement', 'Éviter d''apprendre l''anglais'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Faut-il apprendre plusieurs langues étrangères ?' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Selon l''auteur, qu''est-ce qu''apprendre une langue permet, au-delà de la communication ?', array['S''ouvrir à une culture et à une autre manière de penser', 'Gagner plus d''argent immédiatement', 'Éviter d''apprendre l''anglais'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Faut-il apprendre plusieurs langues étrangères ?' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Selon l''auteur, qu''est-ce qu''apprendre une langue permet, au-delà de la communication ?', array['S''ouvrir à une culture et à une autre manière de penser', 'Gagner plus d''argent immédiatement', 'Éviter d''apprendre l''anglais'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Faut-il apprendre plusieurs langues étrangères ?' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Selon l''auteur, qu''est-ce qu''apprendre une langue permet, au-delà de la communication ?', array['S''ouvrir à une culture et à une autre manière de penser', 'Gagner plus d''argent immédiatement', 'Éviter d''apprendre l''anglais'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Faut-il apprendre plusieurs langues étrangères ?' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Que montrent les études mentionnées dans le texte à propos du plurilinguisme ?', array['Il améliore les capacités cognitives et retarde certaines maladies', 'Il n''a aucun effet sur le cerveau', 'Il complique uniquement la vie quotidienne'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Faut-il apprendre plusieurs langues étrangères ?' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Que montrent les études mentionnées dans le texte à propos du plurilinguisme ?', array['Il améliore les capacités cognitives et retarde certaines maladies', 'Il n''a aucun effet sur le cerveau', 'Il complique uniquement la vie quotidienne'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Faut-il apprendre plusieurs langues étrangères ?' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Que montrent les études mentionnées dans le texte à propos du plurilinguisme ?', array['Il améliore les capacités cognitives et retarde certaines maladies', 'Il n''a aucun effet sur le cerveau', 'Il complique uniquement la vie quotidienne'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Faut-il apprendre plusieurs langues étrangères ?' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Que montrent les études mentionnées dans le texte à propos du plurilinguisme ?', array['Il améliore les capacités cognitives et retarde certaines maladies', 'Il n''a aucun effet sur le cerveau', 'Il complique uniquement la vie quotidienne'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Faut-il apprendre plusieurs langues étrangères ?' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Quelle est la conclusion de l''auteur sur l''apprentissage de plusieurs langues ?', array['Ce n''est pas strictement nécessaire, mais cela reste très enrichissant', 'C''est totalement inutile aujourd''hui', 'C''est obligatoire pour tout le monde'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Faut-il apprendre plusieurs langues étrangères ?' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Quelle est la conclusion de l''auteur sur l''apprentissage de plusieurs langues ?', array['Ce n''est pas strictement nécessaire, mais cela reste très enrichissant', 'C''est totalement inutile aujourd''hui', 'C''est obligatoire pour tout le monde'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Faut-il apprendre plusieurs langues étrangères ?' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Quelle est la conclusion de l''auteur sur l''apprentissage de plusieurs langues ?', array['Ce n''est pas strictement nécessaire, mais cela reste très enrichissant', 'C''est totalement inutile aujourd''hui', 'C''est obligatoire pour tout le monde'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Faut-il apprendre plusieurs langues étrangères ?' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Quelle est la conclusion de l''auteur sur l''apprentissage de plusieurs langues ?', array['Ce n''est pas strictement nécessaire, mais cela reste très enrichissant', 'C''est totalement inutile aujourd''hui', 'C''est obligatoire pour tout le monde'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Faut-il apprendre plusieurs langues étrangères ?' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Which day does the Meyer family go to the mountains?', array['On Sunday', 'On Saturday', 'On Monday'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Ein Ausflug in die Berge' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Quel jour la famille Meyer va-t-elle à la montagne ?', array['Le dimanche', 'Le samedi', 'Le lundi'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Ein Ausflug in die Berge' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'An welchem Tag fährt die Familie Meyer in die Berge?', array['Am Sonntag', 'Am Samstag', 'Am Montag'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Ein Ausflug in die Berge' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '迈耶一家哪一天去山里？', array['星期日', '星期六', '星期一'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Ein Ausflug in die Berge' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What do the children do during the hike?', array['They pick colorful flowers', 'They fish in the lake', 'They sleep in a tent'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Ein Ausflug in die Berge' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Que font les enfants pendant la randonnée ?', array['Ils cueillent des fleurs colorées', 'Ils pêchent dans le lac', 'Ils dorment sous une tente'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Ein Ausflug in die Berge' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was machen die Kinder während der Wanderung?', array['Sie pflücken bunte Blumen', 'Sie angeln im See', 'Sie schlafen in einem Zelt'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Ein Ausflug in die Berge' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '徒步时孩子们做了什么？', array['采摘五颜六色的花', '在湖里钓鱼', '在帐篷里睡觉'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Ein Ausflug in die Berge' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Which animal do they see flying above them?', array['An eagle', 'A bear', 'A deer'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Ein Ausflug in die Berge' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Quel animal voient-ils voler au-dessus d''eux ?', array['Un aigle', 'Un ours', 'Un cerf'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Ein Ausflug in die Berge' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Welches Tier sehen sie über sich fliegen?', array['Einen Adler', 'Einen Bären', 'Einen Hirsch'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Ein Ausflug in die Berge' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '他们看到什么动物在头顶上飞过？', array['一只鹰', '一头熊', '一只鹿'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Ein Ausflug in die Berge' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Seit wann hat Frau Becker Kopfschmerzen?', array['Seit drei Tagen', 'Seit einer Woche', 'Seit heute Morgen'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Beim Arzt' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Seit wann hat Frau Becker Kopfschmerzen?', array['Seit drei Tagen', 'Seit einer Woche', 'Seit heute Morgen'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Beim Arzt' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Seit wann hat Frau Becker Kopfschmerzen?', array['Seit drei Tagen', 'Seit einer Woche', 'Seit heute Morgen'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Beim Arzt' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Seit wann hat Frau Becker Kopfschmerzen?', array['Seit drei Tagen', 'Seit einer Woche', 'Seit heute Morgen'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Beim Arzt' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was vermutet der Arzt als Ursache für die Kopfschmerzen?', array['Stress bei der Arbeit', 'Eine Erkältung', 'Eine Allergie'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Beim Arzt' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was vermutet der Arzt als Ursache für die Kopfschmerzen?', array['Stress bei der Arbeit', 'Eine Erkältung', 'Eine Allergie'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Beim Arzt' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was vermutet der Arzt als Ursache für die Kopfschmerzen?', array['Stress bei der Arbeit', 'Eine Erkältung', 'Eine Allergie'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Beim Arzt' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was vermutet der Arzt als Ursache für die Kopfschmerzen?', array['Stress bei der Arbeit', 'Eine Erkältung', 'Eine Allergie'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Beim Arzt' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was soll Frau Becker tun, wenn die Kopfschmerzen nicht besser werden?', array['In einer Woche wiederkommen', 'Sofort ins Krankenhaus gehen', 'Die Arbeit kündigen'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Beim Arzt' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was soll Frau Becker tun, wenn die Kopfschmerzen nicht besser werden?', array['In einer Woche wiederkommen', 'Sofort ins Krankenhaus gehen', 'Die Arbeit kündigen'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Beim Arzt' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was soll Frau Becker tun, wenn die Kopfschmerzen nicht besser werden?', array['In einer Woche wiederkommen', 'Sofort ins Krankenhaus gehen', 'Die Arbeit kündigen'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Beim Arzt' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was soll Frau Becker tun, wenn die Kopfschmerzen nicht besser werden?', array['In einer Woche wiederkommen', 'Sofort ins Krankenhaus gehen', 'Die Arbeit kündigen'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Beim Arzt' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Wann wurde das Mülltrennungssystem in Deutschland eingeführt?', array['In den 1990er-Jahren', 'Im 19. Jahrhundert', 'Nach dem Zweiten Weltkrieg'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Die Mülltrennung in Deutschland' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Wann wurde das Mülltrennungssystem in Deutschland eingeführt?', array['In den 1990er-Jahren', 'Im 19. Jahrhundert', 'Nach dem Zweiten Weltkrieg'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Die Mülltrennung in Deutschland' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Wann wurde das Mülltrennungssystem in Deutschland eingeführt?', array['In den 1990er-Jahren', 'Im 19. Jahrhundert', 'Nach dem Zweiten Weltkrieg'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Die Mülltrennung in Deutschland' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Wann wurde das Mülltrennungssystem in Deutschland eingeführt?', array['In den 1990er-Jahren', 'Im 19. Jahrhundert', 'Nach dem Zweiten Weltkrieg'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Die Mülltrennung in Deutschland' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was kritisieren manche Menschen am deutschen Recyclingsystem?', array['Dass ein Teil des getrennten Mülls trotzdem verbrannt wird', 'Dass es in Deutschland gar keine Mülltrennung gibt', 'Dass die Tonnen zu klein sind'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Die Mülltrennung in Deutschland' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was kritisieren manche Menschen am deutschen Recyclingsystem?', array['Dass ein Teil des getrennten Mülls trotzdem verbrannt wird', 'Dass es in Deutschland gar keine Mülltrennung gibt', 'Dass die Tonnen zu klein sind'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Die Mülltrennung in Deutschland' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was kritisieren manche Menschen am deutschen Recyclingsystem?', array['Dass ein Teil des getrennten Mülls trotzdem verbrannt wird', 'Dass es in Deutschland gar keine Mülltrennung gibt', 'Dass die Tonnen zu klein sind'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Die Mülltrennung in Deutschland' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was kritisieren manche Menschen am deutschen Recyclingsystem?', array['Dass ein Teil des getrennten Mülls trotzdem verbrannt wird', 'Dass es in Deutschland gar keine Mülltrennung gibt', 'Dass die Tonnen zu klein sind'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Die Mülltrennung in Deutschland' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was bietet das Pfandsystem den Verbrauchern?', array['Einen finanziellen Anreiz, Flaschen und Dosen zurückzugeben', 'Kostenlose Mülltonnen für zu Hause', 'Einen Rabatt beim nächsten Einkauf'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Die Mülltrennung in Deutschland' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was bietet das Pfandsystem den Verbrauchern?', array['Einen finanziellen Anreiz, Flaschen und Dosen zurückzugeben', 'Kostenlose Mülltonnen für zu Hause', 'Einen Rabatt beim nächsten Einkauf'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Die Mülltrennung in Deutschland' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was bietet das Pfandsystem den Verbrauchern?', array['Einen finanziellen Anreiz, Flaschen und Dosen zurückzugeben', 'Kostenlose Mülltonnen für zu Hause', 'Einen Rabatt beim nächsten Einkauf'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Die Mülltrennung in Deutschland' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was bietet das Pfandsystem den Verbrauchern?', array['Einen finanziellen Anreiz, Flaschen und Dosen zurückzugeben', 'Kostenlose Mülltonnen für zu Hause', 'Einen Rabatt beim nächsten Einkauf'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Die Mülltrennung in Deutschland' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'How many nights does Laura want to stay?', array['Two nights', 'Three nights', 'One night'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Booking a Hotel Room' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'How many nights does Laura want to stay?', array['Two nights', 'Three nights', 'One night'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Booking a Hotel Room' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'How many nights does Laura want to stay?', array['Two nights', 'Three nights', 'One night'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Booking a Hotel Room' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'How many nights does Laura want to stay?', array['Two nights', 'Three nights', 'One night'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Booking a Hotel Room' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Why does Laura want a double room?', array['Because her husband is coming with her', 'Because it is cheaper than a single room', 'Because the single rooms are full'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Booking a Hotel Room' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Why does Laura want a double room?', array['Because her husband is coming with her', 'Because it is cheaper than a single room', 'Because the single rooms are full'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Booking a Hotel Room' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Why does Laura want a double room?', array['Because her husband is coming with her', 'Because it is cheaper than a single room', 'Because the single rooms are full'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Booking a Hotel Room' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Why does Laura want a double room?', array['Because her husband is coming with her', 'Because it is cheaper than a single room', 'Because the single rooms are full'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Booking a Hotel Room' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'How does Laura decide to pay?', array['Now, online', 'Later, at the hotel', 'She does not pay at all'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Booking a Hotel Room' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'How does Laura decide to pay?', array['Now, online', 'Later, at the hotel', 'She does not pay at all'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Booking a Hotel Room' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'How does Laura decide to pay?', array['Now, online', 'Later, at the hotel', 'She does not pay at all'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Booking a Hotel Room' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'How does Laura decide to pay?', array['Now, online', 'Later, at the hotel', 'She does not pay at all'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Booking a Hotel Room' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'According to the text, what is one benefit of learning to code?', array['It teaches students to think logically and solve problems step by step', 'It guarantees a high-paying job for everyone', 'It replaces the need for math class'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Should Schools Teach Coding?' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'According to the text, what is one benefit of learning to code?', array['It teaches students to think logically and solve problems step by step', 'It guarantees a high-paying job for everyone', 'It replaces the need for math class'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Should Schools Teach Coding?' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'According to the text, what is one benefit of learning to code?', array['It teaches students to think logically and solve problems step by step', 'It guarantees a high-paying job for everyone', 'It replaces the need for math class'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Should Schools Teach Coding?' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'According to the text, what is one benefit of learning to code?', array['It teaches students to think logically and solve problems step by step', 'It guarantees a high-paying job for everyone', 'It replaces the need for math class'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Should Schools Teach Coding?' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What does the author suggest schools should NOT do?', array['Force children to spend all their time in front of a screen', 'Teach any technology at all', 'Allow students to choose their own subjects'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Should Schools Teach Coding?' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What does the author suggest schools should NOT do?', array['Force children to spend all their time in front of a screen', 'Teach any technology at all', 'Allow students to choose their own subjects'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Should Schools Teach Coding?' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What does the author suggest schools should NOT do?', array['Force children to spend all their time in front of a screen', 'Teach any technology at all', 'Allow students to choose their own subjects'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Should Schools Teach Coding?' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What does the author suggest schools should NOT do?', array['Force children to spend all their time in front of a screen', 'Teach any technology at all', 'Allow students to choose their own subjects'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Should Schools Teach Coding?' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What is the author''s overall opinion about coding in schools?', array['Schools should continue to introduce coding without replacing other subjects', 'Coding should be the only subject taught', 'Coding is not useful for most students'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Should Schools Teach Coding?' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What is the author''s overall opinion about coding in schools?', array['Schools should continue to introduce coding without replacing other subjects', 'Coding should be the only subject taught', 'Coding is not useful for most students'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Should Schools Teach Coding?' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What is the author''s overall opinion about coding in schools?', array['Schools should continue to introduce coding without replacing other subjects', 'Coding should be the only subject taught', 'Coding is not useful for most students'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Should Schools Teach Coding?' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What is the author''s overall opinion about coding in schools?', array['Schools should continue to introduce coding without replacing other subjects', 'Coding should be the only subject taught', 'Coding is not useful for most students'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Should Schools Teach Coding?' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Why are coffee cherries usually harvested by hand?', array['Because they ripen at different times, even on the same branch', 'Because machines cannot reach coffee farms', 'Because hand-picked coffee is always cheaper'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'How Coffee Reaches Your Cup' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Why are coffee cherries usually harvested by hand?', array['Because they ripen at different times, even on the same branch', 'Because machines cannot reach coffee farms', 'Because hand-picked coffee is always cheaper'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'How Coffee Reaches Your Cup' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Why are coffee cherries usually harvested by hand?', array['Because they ripen at different times, even on the same branch', 'Because machines cannot reach coffee farms', 'Because hand-picked coffee is always cheaper'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'How Coffee Reaches Your Cup' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Why are coffee cherries usually harvested by hand?', array['Because they ripen at different times, even on the same branch', 'Because machines cannot reach coffee farms', 'Because hand-picked coffee is always cheaper'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'How Coffee Reaches Your Cup' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'According to the text, what is one of the most controversial stages of the coffee industry?', array['Exporting, since farmers often receive only a small fraction of the retail price', 'Roasting, because it takes too long', 'Harvesting, because it is dangerous'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'How Coffee Reaches Your Cup' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'According to the text, what is one of the most controversial stages of the coffee industry?', array['Exporting, since farmers often receive only a small fraction of the retail price', 'Roasting, because it takes too long', 'Harvesting, because it is dangerous'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'How Coffee Reaches Your Cup' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'According to the text, what is one of the most controversial stages of the coffee industry?', array['Exporting, since farmers often receive only a small fraction of the retail price', 'Roasting, because it takes too long', 'Harvesting, because it is dangerous'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'How Coffee Reaches Your Cup' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'According to the text, what is one of the most controversial stages of the coffee industry?', array['Exporting, since farmers often receive only a small fraction of the retail price', 'Roasting, because it takes too long', 'Harvesting, because it is dangerous'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'How Coffee Reaches Your Cup' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What can even a few seconds of difference in roasting cause?', array['The difference between a balanced cup and a burnt, bitter one', 'No difference at all', 'A change in the coffee''s country of origin'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'How Coffee Reaches Your Cup' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What can even a few seconds of difference in roasting cause?', array['The difference between a balanced cup and a burnt, bitter one', 'No difference at all', 'A change in the coffee''s country of origin'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'How Coffee Reaches Your Cup' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What can even a few seconds of difference in roasting cause?', array['The difference between a balanced cup and a burnt, bitter one', 'No difference at all', 'A change in the coffee''s country of origin'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'How Coffee Reaches Your Cup' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What can even a few seconds of difference in roasting cause?', array['The difference between a balanced cup and a burnt, bitter one', 'No difference at all', 'A change in the coffee''s country of origin'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'How Coffee Reaches Your Cup' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What do the children build on the beach?', array['A sandcastle', 'A swimming pool', 'A paper boat'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Un día en la playa' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Que construisent les enfants sur la plage ?', array['Un château de sable', 'Une piscine', 'Un bateau en papier'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Un día en la playa' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was bauen die Kinder am Strand?', array['Eine Sandburg', 'Ein Schwimmbecken', 'Ein Papierboot'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Un día en la playa' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '孩子们在海滩上建了什么？', array['一座沙堡', '一个游泳池', '一艘纸船'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Un día en la playa' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What does Marta do before eating?', array['She swims a little and rests under the umbrella', 'She sleeps all morning', 'She plays a soccer match'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Un día en la playa' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Que fait Marta avant de manger ?', array['Elle nage un peu et se repose sous le parasol', 'Elle dort toute la matinée', 'Elle joue un match de football'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Un día en la playa' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was macht Marta vor dem Essen?', array['Sie schwimmt ein wenig und ruht sich unter dem Sonnenschirm aus', 'Sie schläft den ganzen Vormittag', 'Sie spielt ein Fußballspiel'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Un día en la playa' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '玛尔塔吃饭前做了什么？', array['游了一会儿泳，然后在遮阳伞下休息', '睡了一上午', '踢了一场足球赛'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Un día en la playa' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What color does the sky turn in the afternoon?', array['Orange and pink', 'Gray and black', 'Green'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Un día en la playa' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'De quelle couleur le ciel devient-il l''après-midi ?', array['Orange et rose', 'Gris et noir', 'Vert'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Un día en la playa' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Welche Farbe nimmt der Himmel am Nachmittag an?', array['Orange und Rosa', 'Grau und Schwarz', 'Grün'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Un día en la playa' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '下午的天空变成了什么颜色？', array['橙色和粉红色', '灰色和黑色', '绿色'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'Un día en la playa' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'According to one of the legends, why did tavern keepers cover wine glasses?', array['To keep flies from getting in', 'So the wine would cool down faster', 'To decorate the bar counter'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El tapeo: una tradición española' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Selon l''une des légendes, pourquoi les taverniers couvraient-ils les verres de vin ?', array['Pour empêcher les mouches d''entrer', 'Pour que le vin refroidisse plus vite', 'Pour décorer le comptoir du bar'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El tapeo: una tradición española' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Warum deckten die Wirte laut einer der Legenden die Weingläser ab?', array['Damit keine Fliegen hineinkamen', 'Damit der Wein schneller abkühlte', 'Um die Theke zu dekorieren'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El tapeo: una tradición española' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '根据其中一个传说，酒馆老板为什么要给酒杯盖上盖子？', array['为了不让苍蝇飞进去', '为了让酒冷却得更快', '为了装饰吧台'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El tapeo: una tradición española' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'According to the text, what does tapeo encourage most?', array['Conversation and togetherness', 'Eating silently and quickly', 'Eating as cheaply as possible'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El tapeo: una tradición española' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Selon le texte, qu''est-ce que le tapeo favorise le plus ?', array['La conversation et la convivialité', 'Manger en silence et vite', 'Manger au moindre coût'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El tapeo: una tradición española' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was fördert das Tapeo laut dem Text am meisten?', array['Gespräch und Geselligkeit', 'Schweigend und schnell essen', 'So billig wie möglich essen'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El tapeo: una tradición española' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '根据文章，“tapeo”最能促进什么？', array['交谈和相聚', '默默地、快速地吃饭', '尽可能吃得便宜'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El tapeo: una tradición española' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Where do many Spaniards insist the authentic tapeo experience is found?', array['Walking the streets of a Spanish city', 'Only in luxury restaurants', 'Only by cooking at home'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El tapeo: una tradición española' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Où de nombreux Espagnols affirment-ils que l''on vit l''expérience authentique du tapeo ?', array['En parcourant les rues d''une ville espagnole', 'Uniquement dans des restaurants de luxe', 'Uniquement en cuisinant chez soi'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El tapeo: una tradición española' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Wo, betonen viele Spanier, erlebt man das authentische Tapeo?', array['Beim Streifen durch die Straßen einer spanischen Stadt', 'Nur in Luxusrestaurants', 'Nur beim Kochen zu Hause'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El tapeo: una tradición española' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '许多西班牙人坚持认为，在哪里才能体验到真正的“tapeo”？', array['漫步在西班牙城市的街头', '只有在豪华餐厅', '只能在家里做饭'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El tapeo: una tradición española' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'According to the text, which group tends to feel more lonely when working from home?', array['People who live alone', 'People with young children', 'People who work in very large offices'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El teletrabajo, ¿libertad o aislamiento?' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Selon le texte, quel groupe ressent le plus de solitude avec le télétravail ?', array['Les personnes qui vivent seules', 'Les personnes qui ont de jeunes enfants', 'Les personnes qui travaillent dans de très grands bureaux'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El teletrabajo, ¿libertad o aislamiento?' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Welche Gruppe fühlt sich laut dem Text im Homeoffice am häufigsten einsam?', array['Menschen, die allein leben', 'Menschen mit kleinen Kindern', 'Menschen, die in sehr großen Büros arbeiten'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El teletrabajo, ¿libertad o aislamiento?' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '根据文章，哪一类人在远程办公时最容易感到孤独？', array['独居的人', '有年幼孩子的人', '在大型办公室工作的人'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El teletrabajo, ¿libertad o aislamiento?' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Which two different forms of remote work does the author distinguish?', array['Remote work imposed abruptly and a well-planned hybrid model', 'Legal remote work and illegal remote work', 'Paid remote work and unpaid remote work'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El teletrabajo, ¿libertad o aislamiento?' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Quelles deux formes différentes de télétravail l''auteur distingue-t-il ?', array['Le télétravail imposé brutalement et un modèle hybride bien planifié', 'Le télétravail légal et le télétravail illégal', 'Le télétravail rémunéré et le télétravail non rémunéré'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El teletrabajo, ¿libertad o aislamiento?' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Welche zwei verschiedenen Formen von Homeoffice unterscheidet der Autor?', array['Abrupt verordnetes Homeoffice und ein gut geplantes Hybridmodell', 'Legales und illegales Homeoffice', 'Bezahltes und unbezahltes Homeoffice'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El teletrabajo, ¿libertad o aislamiento?' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '作者区分了哪两种不同形式的远程办公？', array['突然被强制实行的远程办公，以及规划良好的混合模式', '合法的远程办公和非法的远程办公', '有薪的远程办公和无薪的远程办公'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El teletrabajo, ¿libertad o aislamiento?' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What is the author''s final conclusion about remote work?', array['It is neither good nor bad in itself; its success depends on how companies manage it', 'It is always better than working on site', 'It should be banned in all companies'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El teletrabajo, ¿libertad o aislamiento?' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Quelle est la conclusion finale de l''auteur sur le télétravail ?', array['Il n''est ni bon ni mauvais en soi ; son succès dépend de la façon dont les entreprises le gèrent', 'Il est toujours préférable au travail sur site', 'Il devrait être interdit dans toutes les entreprises'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El teletrabajo, ¿libertad o aislamiento?' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was ist das abschließende Fazit des Autors zum Homeoffice?', array['Es ist an sich weder gut noch schlecht; sein Erfolg hängt davon ab, wie Unternehmen es gestalten', 'Es ist immer besser als Präsenzarbeit', 'Es sollte in allen Unternehmen verboten werden'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El teletrabajo, ¿libertad o aislamiento?' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '作者对远程办公的最终结论是什么？', array['它本身无所谓好坏，成败取决于企业如何管理', '它总是比到岗办公更好', '应该在所有企业中禁止'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = 'El teletrabajo, ¿libertad o aislamiento?' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What does Xiaoming want to buy at the store?', array['A pen and a notebook', 'A book and a pencil', 'A pair of shoes'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '在商店' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Qu''est-ce que Xiaoming veut acheter dans la boutique ?', array['Un stylo et un cahier', 'Un livre et un crayon', 'Une paire de chaussures'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '在商店' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Was möchte Xiaoming im Laden kaufen?', array['Einen Stift und ein Heft', 'Ein Buch und einen Bleistift', 'Ein Paar Schuhe'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '在商店' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '小明想在商店里买什么？', array['一支笔和一个本子', '一本书和一支铅笔', '一双鞋'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '在商店' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'What color is the pen Xiaoming chooses?', array['Blue', 'Red', 'Black'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '在商店' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'De quelle couleur est le stylo que choisit Xiaoming ?', array['Bleu', 'Rouge', 'Noir'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '在商店' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Welche Farbe hat der Stift, den Xiaoming auswählt?', array['Blau', 'Rot', 'Schwarz'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '在商店' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '小明选的笔是什么颜色的？', array['蓝色', '红色', '黑色'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '在商店' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'How much does Xiaoming pay in total?', array['Eight yuan', 'Five yuan', 'Ten yuan'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '在商店' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Combien Xiaoming paie-t-il au total ?', array['Huit yuans', 'Cinq yuans', 'Dix yuans'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '在商店' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, 'Wie viel bezahlt Xiaoming insgesamt?', array['Acht Yuan', 'Fünf Yuan', 'Zehn Yuan'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '在商店' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '小明一共付了多少钱？', array['八块钱', '五块钱', '十块钱'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '在商店' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '小美今年几岁？', array['八岁', '十岁', '六岁'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '第一次骑自行车' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '小美今年几岁？', array['八岁', '十岁', '六岁'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '第一次骑自行车' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '小美今年几岁？', array['八岁', '十岁', '六岁'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '第一次骑自行车' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '小美今年几岁？', array['八岁', '十岁', '六岁'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '第一次骑自行车' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '爸爸带小美去哪儿学骑自行车？', array['公园', '学校', '家里的院子'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '第一次骑自行车' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '爸爸带小美去哪儿学骑自行车？', array['公园', '学校', '家里的院子'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '第一次骑自行车' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '爸爸带小美去哪儿学骑自行车？', array['公园', '学校', '家里的院子'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '第一次骑自行车' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '爸爸带小美去哪儿学骑自行车？', array['公园', '学校', '家里的院子'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '第一次骑自行车' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '小美学会骑自行车以后有什么感觉？', array['很惊讶也很高兴', '很害怕也很生气', '很累也很难过'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '第一次骑自行车' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '小美学会骑自行车以后有什么感觉？', array['很惊讶也很高兴', '很害怕也很生气', '很累也很难过'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '第一次骑自行车' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '小美学会骑自行车以后有什么感觉？', array['很惊讶也很高兴', '很害怕也很生气', '很累也很难过'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '第一次骑自行车' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '小美学会骑自行车以后有什么感觉？', array['很惊讶也很高兴', '很害怕也很生气', '很累也很难过'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '第一次骑自行车' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '作者认为手机本身是不是问题？', array['不是，关键在于我们怎么使用它', '是，手机本身就是问题', '手机应该被完全禁止'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '手机应该怎么用？' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '作者认为手机本身是不是问题？', array['不是，关键在于我们怎么使用它', '是，手机本身就是问题', '手机应该被完全禁止'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '手机应该怎么用？' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '作者认为手机本身是不是问题？', array['不是，关键在于我们怎么使用它', '是，手机本身就是问题', '手机应该被完全禁止'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '手机应该怎么用？' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '作者认为手机本身是不是问题？', array['不是，关键在于我们怎么使用它', '是，手机本身就是问题', '手机应该被完全禁止'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '手机应该怎么用？' and b.position = 0 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '如果每天花很多时间看短视频，却没有时间陪家人，会怎么样？', array['手机就变成了一种负担', '手机会变得更聪明', '什么都不会改变'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '手机应该怎么用？' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '如果每天花很多时间看短视频，却没有时间陪家人，会怎么样？', array['手机就变成了一种负担', '手机会变得更聪明', '什么都不会改变'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '手机应该怎么用？' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '如果每天花很多时间看短视频，却没有时间陪家人，会怎么样？', array['手机就变成了一种负担', '手机会变得更聪明', '什么都不会改变'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '手机应该怎么用？' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '如果每天花很多时间看短视频，却没有时间陪家人，会怎么样？', array['手机就变成了一种负担', '手机会变得更聪明', '什么都不会改变'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '手机应该怎么用？' and b.position = 1 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '作者建议家长和孩子一起做什么？', array['制定使用手机的规则，比如每天只能用一个小时', '完全不让孩子用手机', '让孩子随便用手机，没有规则'], b.correct_index, 'en'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '手机应该怎么用？' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'en');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '作者建议家长和孩子一起做什么？', array['制定使用手机的规则，比如每天只能用一个小时', '完全不让孩子用手机', '让孩子随便用手机，没有规则'], b.correct_index, 'fr'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '手机应该怎么用？' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'fr');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '作者建议家长和孩子一起做什么？', array['制定使用手机的规则，比如每天只能用一个小时', '完全不让孩子用手机', '让孩子随便用手机，没有规则'], b.correct_index, 'de'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '手机应该怎么用？' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'de');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select b.text_id, b.position, '作者建议家长和孩子一起做什么？', array['制定使用手机的规则，比如每天只能用一个小时', '完全不让孩子用手机', '让孩子随便用手机，没有规则'], b.correct_index, 'zh'
from comprehension_questions b join texts t on t.id = b.text_id
where t.title = '手机应该怎么用？' and b.position = 2 and b.explanation_lang = 'es'
  and not exists (select 1 from comprehension_questions x where x.text_id = b.text_id and x.position = b.position and x.explanation_lang = 'zh');

-- 2) Permisos del catálogo y de las portadas
-- Ejecutar una vez en Supabase → SQL Editor. Cierra dos permisos demasiado abiertos.

-- 1) Un usuario solo puede crear o editar textos propios de tipo 'user': nunca "oficiales".
drop policy if exists "Users can insert own texts" on texts;
create policy "Users can insert own texts" on texts
  for insert with check (auth.uid() = owner_id and source_type = 'user');
drop policy if exists "Users can update own texts" on texts;
create policy "Users can update own texts" on texts
  for update using (auth.uid() = owner_id) with check (auth.uid() = owner_id and source_type = 'user');

-- 2) Cada usuario solo puede subir o cambiar portadas dentro de su propia carpeta.
drop policy if exists "Authenticated users can upload text covers" on storage.objects;
create policy "Authenticated users can upload text covers" on storage.objects
  for insert to authenticated with check (bucket_id = 'text-covers' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "Authenticated users can update text covers" on storage.objects;
create policy "Authenticated users can update text covers" on storage.objects
  for update to authenticated using (bucket_id = 'text-covers' and (storage.foldername(name))[1] = auth.uid()::text);

update storage.buckets set file_size_limit = 2097152, allowed_mime_types = array['image/png','image/jpeg','image/webp','image/gif'] where id = 'text-covers';

-- 3) Doce lecturas nuevas (francés y chino)
insert into texts (title, content, language, level, source, word_count, source_type)
select 'La journée de Léa', 'Léa habite à Lyon. Elle a vingt ans et elle est étudiante. Le matin, elle se lève à sept heures. Elle boit un café et elle mange une tartine avec de la confiture. Puis elle prend le bus pour aller à l''université. À midi, elle déjeune avec ses amis. L''après-midi, elle travaille à la bibliothèque. Le soir, elle rentre chez elle et elle prépare le dîner. Après le repas, elle lit un peu. Elle se couche à onze heures.', 'fr', 'A1', 'original', 82, 'curated'
where not exists (select 1 from texts where title = 'La journée de Léa');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'La journée de Léa' and source_type = 'curated' limit 1), 0, '¿A qué hora se levanta Léa?', array['A las seis', 'A las siete', 'A las once'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'La journée de Léa' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'La journée de Léa' and source_type = 'curated' limit 1), 1, '¿Cómo va a la universidad?', array['En autobús', 'En bicicleta', 'Caminando'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'La journée de Léa' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'La journée de Léa' and source_type = 'curated' limit 1), 2, '¿Qué hace por la tarde?', array['Prepara la comida', 'Sale a correr', 'Estudia en la biblioteca'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'La journée de Léa' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'La journée de Léa' and source_type = 'curated' limit 1), 2, 'fr', 'Verbos pronominales', 'Verbos como se lever o se coucher llevan un pronombre que concuerda con el sujeto: je me lève, tu te lèves, elle se lève.', '¿Cómo se dice «me acuesto»?', array['Je couche', 'Je me couche', 'Je se couche'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'La journée de Léa' and source_type = 'curated' limit 1) and title = 'Verbos pronominales' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'La journée de Léa' and source_type = 'curated' limit 1), 3, 'fr', 'El artículo partitivo', 'Para una cantidad no contada se usa du, de la o de l'': de la confiture, du pain, de l''eau.', 'Completa: Elle boit ___ eau.', array['de la', 'du', 'de l'''], 2, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'La journée de Léa' and source_type = 'curated' limit 1) and title = 'El artículo partitivo' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select 'Mon petit appartement', 'J''habite dans un petit appartement au troisième étage. Il y a une chambre, une cuisine et une salle de bains. Dans ma chambre, il y a un lit, une table et une grande fenêtre. Sur la table, il y a mon ordinateur et des livres. La cuisine est petite, mais elle est claire. J''aime préparer des soupes. Mon chat s''appelle Moustache. Il dort souvent sur le canapé. Je suis très content ici.', 'fr', 'A1', 'original', 75, 'curated'
where not exists (select 1 from texts where title = 'Mon petit appartement');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Mon petit appartement' and source_type = 'curated' limit 1), 0, '¿En qué piso está el departamento?', array['En el primero', 'En el segundo', 'En el tercero'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Mon petit appartement' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Mon petit appartement' and source_type = 'curated' limit 1), 1, '¿Qué hay sobre la mesa?', array['Una computadora y libros', 'Un gato y un plato', 'Una lámpara y flores'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Mon petit appartement' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Mon petit appartement' and source_type = 'curated' limit 1), 2, '¿Dónde suele dormir el gato?', array['En la cama', 'En el sofá', 'En la cocina'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Mon petit appartement' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'Mon petit appartement' and source_type = 'curated' limit 1), 1, 'fr', 'Il y a', 'Il y a significa «hay» y no cambia en plural: il y a un lit, il y a des livres.', 'Completa: ___ deux chats.', array['Il y a', 'Il y ont', 'Ils sont'], 0, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'Mon petit appartement' and source_type = 'curated' limit 1) and title = 'Il y a' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'Mon petit appartement' and source_type = 'curated' limit 1), 4, 'fr', 'Concordancia del adjetivo', 'El adjetivo concuerda con el sustantivo. En femenino suele añadir -e: petit → petite, clair → claire.', 'Una ventana grande es…', array['une grand fenêtre', 'une grande fenêtre', 'un grande fenêtre'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'Mon petit appartement' and source_type = 'curated' limit 1) and title = 'Concordancia del adjetivo' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select 'Un week-end à la mer', 'Le week-end dernier, je suis allé à la mer avec ma sœur. Nous avons pris le train très tôt le samedi matin. Le voyage a duré trois heures. Quand nous sommes arrivés, il faisait beau, mais il y avait beaucoup de vent. Nous avons marché sur la plage et nous avons ramassé des coquillages. À midi, nous avons mangé du poisson dans un petit restaurant près du port. L''après-midi, ma sœur s''est baignée. Moi, je n''ai pas voulu, parce que l''eau était trop froide. Le dimanche soir, nous sommes rentrés fatigués mais heureux.', 'fr', 'A2', 'original', 99, 'curated'
where not exists (select 1 from texts where title = 'Un week-end à la mer');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Un week-end à la mer' and source_type = 'curated' limit 1), 0, '¿Con quién fue a la playa?', array['Con su hermana', 'Con un amigo', 'Con sus padres'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Un week-end à la mer' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Un week-end à la mer' and source_type = 'curated' limit 1), 1, '¿Por qué no se bañó?', array['Porque había mucha gente', 'Porque el agua estaba fría', 'Porque olvidó su ropa'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Un week-end à la mer' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Un week-end à la mer' and source_type = 'curated' limit 1), 2, '¿Cuánto duró el viaje en tren?', array['Una hora', 'Dos horas', 'Tres horas'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Un week-end à la mer' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'Un week-end à la mer' and source_type = 'curated' limit 1), 0, 'fr', 'Passé composé con être', 'Los verbos de movimiento como aller, arriver o rentrer usan être, y el participio concuerda: elle est allée, nous sommes rentrés.', 'Completa: Elle ___ arrivée.', array['a', 'est', 'ai'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'Un week-end à la mer' and source_type = 'curated' limit 1) and title = 'Passé composé con être' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'Un week-end à la mer' and source_type = 'curated' limit 1), 3, 'fr', 'El imparfait para describir', 'El passé composé cuenta lo que pasó; el imparfait describe cómo estaban las cosas: il faisait beau, l''eau était froide.', '¿Cuál describe una situación?', array['Il faisait froid', 'Nous avons mangé', 'Je suis parti'], 0, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'Un week-end à la mer' and source_type = 'curated' limit 1) and title = 'El imparfait para describir' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select 'Le nouveau voisin', 'Depuis un mois, j''ai un nouveau voisin. Il s''appelle Karim et il est boulanger. Comme il commence à travailler à quatre heures du matin, il se couche très tôt. Au début, je ne le voyais jamais. Un jour, il a frappé à ma porte avec un grand pain encore chaud. Il m''a demandé si je pouvais arroser ses plantes pendant ses vacances. J''ai accepté avec plaisir. Quand il est revenu, il m''a invité à dîner. Il m''a appris à faire une pâte à pizza. Maintenant, nous cuisinons ensemble presque tous les dimanches.', 'fr', 'A2', 'original', 98, 'curated'
where not exists (select 1 from texts where title = 'Le nouveau voisin');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Le nouveau voisin' and source_type = 'curated' limit 1), 0, '¿En qué trabaja Karim?', array['Es cocinero', 'Es panadero', 'Es jardinero'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Le nouveau voisin' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Le nouveau voisin' and source_type = 'curated' limit 1), 1, '¿Qué favor le pidió al narrador?', array['Cuidar a su gato', 'Guardar sus llaves', 'Regar sus plantas'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Le nouveau voisin' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Le nouveau voisin' and source_type = 'curated' limit 1), 2, '¿Qué hacen ahora los domingos?', array['Cocinan juntos', 'Salen a caminar', 'Ven una película'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Le nouveau voisin' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'Le nouveau voisin' and source_type = 'curated' limit 1), 3, 'fr', 'Pronombres de objeto directo', 'Le, la y les van antes del verbo: je le vois. En negación: je ne le vois jamais.', '«No la conozco» es…', array['Je ne connais la', 'Je ne la connais pas', 'Je la ne connais pas'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'Le nouveau voisin' and source_type = 'curated' limit 1) and title = 'Pronombres de objeto directo' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'Le nouveau voisin' and source_type = 'curated' limit 1), 5, 'fr', 'Preguntas indirectas con si', 'Para contar una pregunta de sí o no se usa si: il m''a demandé si je pouvais venir.', 'Completa: Elle demande ___ tu viens.', array['si', 'que', 'est-ce'], 0, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'Le nouveau voisin' and source_type = 'curated' limit 1) and title = 'Preguntas indirectas con si' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select 'Apprendre à ralentir', 'Pendant des années, Claire a couru du matin au soir. Elle répondait à ses messages en mangeant et elle regardait son téléphone avant même de sortir du lit. Elle croyait que c''était la seule façon d''être efficace. Un soir, elle s''est rendu compte qu''elle ne se souvenait plus de ce qu''elle avait fait pendant la journée. Elle a alors décidé de changer une petite chose : marcher jusqu''à son bureau sans écouter quoi que ce soit. Les premiers jours, le silence la mettait mal à l''aise. Puis elle a commencé à remarquer les odeurs de la boulangerie, les conversations des commerçants et la couleur du ciel. Elle n''est pas devenue une autre personne, mais elle dort mieux et elle se fâche moins. Si on lui demande son secret, elle répond qu''il faudrait que chacun trouve le sien.', 'fr', 'B1', 'original', 145, 'curated'
where not exists (select 1 from texts where title = 'Apprendre à ralentir');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Apprendre à ralentir' and source_type = 'curated' limit 1), 0, '¿De qué se dio cuenta Claire una noche?', array['De que no recordaba su día', 'De que había perdido el teléfono', 'De que llegaba siempre tarde'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Apprendre à ralentir' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Apprendre à ralentir' and source_type = 'curated' limit 1), 1, '¿Qué cambio decidió hacer?', array['Dejar su trabajo en la oficina', 'Caminar al trabajo sin escuchar nada', 'Acostarse antes de las diez'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Apprendre à ralentir' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'Apprendre à ralentir' and source_type = 'curated' limit 1), 2, '¿Qué efecto tuvo el cambio?', array['Ahora es una persona distinta', 'Trabaja muchas más horas', 'Duerme mejor y se enoja menos'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'Apprendre à ralentir' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'Apprendre à ralentir' and source_type = 'curated' limit 1), 1, 'fr', 'El gérondif', 'En + participio presente indica que dos acciones ocurren a la vez: elle répondait en mangeant.', '«Canta mientras cocina» es…', array['Il chante en cuisinant', 'Il chante à cuisiner', 'Il chante pour cuisiné'], 0, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'Apprendre à ralentir' and source_type = 'curated' limit 1) and title = 'El gérondif' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'Apprendre à ralentir' and source_type = 'curated' limit 1), 8, 'fr', 'Subjuntivo tras il faut que', 'Después de il faut que o il faudrait que se usa el subjuntivo: il faut que tu viennes, que chacun trouve.', 'Completa: Il faut que tu ___.', array['viens', 'viennes', 'venir'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'Apprendre à ralentir' and source_type = 'curated' limit 1) and title = 'Subjuntivo tras il faut que' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select 'La bibliothèque des objets', 'Dans un quartier de Nantes, une association prête des objets comme une bibliothèque prête des livres. Perceuses, tentes, machines à coudre ou appareils à raclette : les habitants empruntent ce dont ils ont besoin et le rapportent quelques jours plus tard. L''idée part d''un constat simple. Une perceuse ne sert, dit-on, que quelques minutes au cours de sa vie, alors que sa fabrication exige des métaux et de l''énergie. Pourtant, convaincre les gens de renoncer à posséder n''a pas été facile. Certains craignaient que le matériel soit abîmé, d''autres qu''il ne soit jamais disponible au bon moment. Les bénévoles ont donc mis en place une caution modeste et un système de réservation. Au bout de deux ans, les pannes restent rares et, surtout, des voisins qui ne se parlaient pas échangent désormais des conseils de bricolage. Le succès demeure fragile, car l''association dépend de subventions qui pourraient disparaître.', 'fr', 'B2', 'original', 155, 'curated'
where not exists (select 1 from texts where title = 'La bibliothèque des objets');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'La bibliothèque des objets' and source_type = 'curated' limit 1), 0, '¿Qué presta la asociación?', array['Objetos de uso ocasional', 'Libros antiguos y revistas', 'Dinero para reformas'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'La bibliothèque des objets' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'La bibliothèque des objets' and source_type = 'curated' limit 1), 1, '¿Qué temían algunas personas?', array['Que el precio subiera cada año', 'Que las cosas se dañaran o no hubiera', 'Que hubiera que hacer cursos'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'La bibliothèque des objets' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = 'La bibliothèque des objets' and source_type = 'curated' limit 1), 2, '¿Por qué el éxito es frágil?', array['Porque los vecinos no se hablan', 'Porque las máquinas se rompen mucho', 'Porque depende de subvenciones'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = 'La bibliothèque des objets' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'La bibliothèque des objets' and source_type = 'curated' limit 1), 1, 'fr', 'Ce dont', 'Ce dont reemplaza a algo introducido por de: avoir besoin de → ce dont j''ai besoin.', 'Completa: Voilà ___ je rêve.', array['ce que', 'ce dont', 'ce qui'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'La bibliothèque des objets' and source_type = 'curated' limit 1) and title = 'Ce dont' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = 'La bibliothèque des objets' and source_type = 'curated' limit 1), 5, 'fr', 'Subjuntivo tras un temor', 'Craindre que, avoir peur que y expresiones de emoción piden subjuntivo: je crains que ce soit trop tard.', 'Completa: J''ai peur qu''il ___ parti.', array['est', 'sera', 'soit'], 2, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = 'La bibliothèque des objets' and source_type = 'curated' limit 1) and title = 'Subjuntivo tras un temor' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select '我的一天', '我叫王明，我是学生。我每天早上七点起床。起床以后，我喝一杯牛奶，吃两个包子。八点我去学校。我喜欢我的老师和同学。中午我在学校吃饭。下午四点我回家。晚上我看书，也看一点儿电视。我十点睡觉。', 'zh', 'A1', 'original', 53, 'curated'
where not exists (select 1 from texts where title = '我的一天');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '我的一天' and source_type = 'curated' limit 1), 0, '¿A qué hora se levanta Wang Ming?', array['A las seis', 'A las siete', 'A las ocho'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '我的一天' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '我的一天' and source_type = 'curated' limit 1), 1, '¿Qué desayuna?', array['Leche y baozi', 'Arroz y té', 'Pan y huevo'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '我的一天' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '我的一天' and source_type = 'curated' limit 1), 2, '¿Dónde almuerza?', array['En su casa', 'En un parque', 'En la escuela'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '我的一天' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '我的一天' and source_type = 'curated' limit 1), 1, 'zh', 'La hora va antes del verbo', 'En chino el momento se dice antes de la acción: 我七点起床 (yo a las siete me levanto).', '¿Cuál es correcta?', array['我睡觉十点', '我十点睡觉', '睡觉我十点'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '我的一天' and source_type = 'curated' limit 1) and title = 'La hora va antes del verbo' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '我的一天' and source_type = 'curated' limit 1), 2, 'zh', 'Clasificadores', 'Entre el número y el sustantivo va un clasificador. 个 es el general; 杯 se usa para vasos y tazas. Ante un clasificador, «dos» es 两.', '«Dos personas» es…', array['二人个', '两个人', '两人个'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '我的一天' and source_type = 'curated' limit 1) and title = 'Clasificadores' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select '我的房间', '这是我的房间。房间不大，可是很干净。房间里有一张床、一张桌子和两把椅子。桌子上有我的电脑和几本书。床旁边有一个小书架。窗户外面有一棵大树。我的猫很喜欢坐在窗户旁边看鸟。我也很喜欢我的房间。', 'zh', 'A1', 'original', 49, 'curated'
where not exists (select 1 from texts where title = '我的房间');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '我的房间' and source_type = 'curated' limit 1), 0, '¿Cómo es la habitación?', array['Grande y oscura', 'Pequeña y limpia', 'Nueva y ruidosa'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '我的房间' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '我的房间' and source_type = 'curated' limit 1), 1, '¿Qué hay sobre la mesa?', array['Un gato y un vaso', 'Ropa y zapatos', 'Computadora y libros'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '我的房间' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '我的房间' and source_type = 'curated' limit 1), 2, '¿Qué le gusta hacer al gato?', array['Mirar pájaros', 'Dormir en la cama', 'Jugar en el árbol'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '我的房间' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '我的房间' and source_type = 'curated' limit 1), 2, 'zh', 'Lugar + 有 + cosa', 'Para decir que en un sitio hay algo, se pone primero el lugar y luego 有: 桌子上有书.', '«En la escuela hay un árbol» es…', array['学校里有一棵树', '有学校里一棵树', '一棵树有学校里'], 0, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '我的房间' and source_type = 'curated' limit 1) and title = 'Lugar + 有 + cosa' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '我的房间' and source_type = 'curated' limit 1), 1, 'zh', 'Adjetivos sin 是', 'Los adjetivos no usan 是: 房间很大. Para negar se usa 不: 房间不大.', '¿Cómo se dice «el libro es pequeño»?', array['书是小', '书很小', '书是很小的吗'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '我的房间' and source_type = 'curated' limit 1) and title = 'Adjetivos sin 是' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select '周末去爬山', '上个星期六，天气很好，我和朋友们一起去爬山。我们早上八点在车站见面，然后坐公共汽车去山下。山不太高，但是路有一点儿难走。我们走了两个小时才到山顶。山顶上的风景漂亮极了，可以看见整个城市。我们在那儿吃了面包和水果，还照了很多照片。下山的时候，忽然下雨了。我们都没带伞，衣服全湿了。虽然很累，可是大家都很开心。', 'zh', 'A2', 'original', 81, 'curated'
where not exists (select 1 from texts where title = '周末去爬山');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '周末去爬山' and source_type = 'curated' limit 1), 0, '¿Cómo fueron hasta la montaña?', array['En autobús', 'En bicicleta', 'En coche'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '周末去爬山' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '周末去爬山' and source_type = 'curated' limit 1), 1, '¿Cuánto tardaron en llegar a la cima?', array['Una hora', 'Dos horas', 'Ocho horas'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '周末去爬山' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '周末去爬山' and source_type = 'curated' limit 1), 2, '¿Qué pasó al bajar?', array['Se perdieron', 'Se hizo de noche', 'Empezó a llover'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '周末去爬山' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '周末去爬山' and source_type = 'curated' limit 1), 3, 'zh', '才: más tarde de lo esperado', '才 indica que algo costó o tardó más: 两个小时才到. Lo contrario es 就, que indica pronto o fácil.', '«Llegó recién a las diez» es…', array['他十点就到了', '他十点才到', '他才到十点了'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '周末去爬山' and source_type = 'curated' limit 1) and title = '才: más tarde de lo esperado' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '周末去爬山' and source_type = 'curated' limit 1), 8, 'zh', '虽然…可是…', '«Aunque…, …». En chino se usan las dos partes: 虽然很累，可是很开心.', 'Completa: 虽然下雨，___我们还是去了。', array['所以', '因为', '可是'], 2, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '周末去爬山' and source_type = 'curated' limit 1) and title = '虽然…可是…' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select '学做饺子', '春节快到了，妈妈教我做饺子。先把面和好，然后把肉和白菜切得很小，放在一起。接着要做饺子皮。妈妈做得又快又好，我做的皮有的太厚，有的太薄。包饺子的时候，我的饺子一个一个都站不起来。爸爸看了哈哈大笑。妈妈说没关系，多练几次就会了。吃饭的时候，我觉得自己包的饺子最好吃。', 'zh', 'A2', 'original', 72, 'curated'
where not exists (select 1 from texts where title = '学做饺子');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '学做饺子' and source_type = 'curated' limit 1), 0, '¿Para qué fiesta preparan jiaozi?', array['El Año Nuevo chino', 'El cumpleaños de la madre', 'La fiesta del colegio'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '学做饺子' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '学做饺子' and source_type = 'curated' limit 1), 1, '¿Qué problema tuvo con la masa?', array['Se le acabó la harina', 'Unas quedaban gruesas y otras finas', 'Le quedó demasiado salada'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '学做饺子' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '学做饺子' and source_type = 'curated' limit 1), 2, '¿Qué le dijo su madre?', array['Que era mejor comprarlos', 'Que dejara trabajar al padre', 'Que con práctica aprendería'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '学做饺子' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '学做饺子' and source_type = 'curated' limit 1), 1, 'zh', 'La construcción 把', '把 adelanta el objeto para decir qué se le hace y con qué resultado: 把书放在桌子上.', '«Pon la taza en la mesa» es…', array['把杯子放在桌子上', '放把杯子在桌子上', '杯子把放桌子上'], 0, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '学做饺子' and source_type = 'curated' limit 1) and title = 'La construcción 把' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '学做饺子' and source_type = 'curated' limit 1), 3, 'zh', 'Verbo + 得 + cómo', '得 une el verbo con la forma en que se hace: 做得很好. 又…又… suma dos cualidades.', 'Completa: 他跑___很快。', array['的', '得', '地'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '学做饺子' and source_type = 'curated' limit 1) and title = 'Verbo + 得 + cómo' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select '一个人旅行', '去年夏天，我第一次一个人去旅行。出发以前，父母很担心，怕我迷路，也怕我遇到麻烦。其实我自己也有点儿紧张。到了那个小城市以后，我发现手机没电了，连旅馆在哪儿都不知道。我只好向路边一位卖水果的阿姨问路。她不但告诉我怎么走，还送给我两个桃子。后来几天，我常常跟不认识的人聊天儿，听他们讲当地的故事。如果跟朋友一起去，我大概不会有这么多机会。回家以后，妈妈说我好像长大了。我觉得一个人旅行最大的收获，不是看了多少风景，而是相信自己能解决问题。', 'zh', 'B1', 'original', 118, 'curated'
where not exists (select 1 from texts where title = '一个人旅行');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '一个人旅行' and source_type = 'curated' limit 1), 0, '¿Qué les preocupaba a sus padres?', array['Que se perdiera o tuviera problemas', 'Que gastara todo su dinero', 'Que no quisiera volver a casa'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '一个人旅行' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '一个人旅行' and source_type = 'curated' limit 1), 1, '¿Qué le pasó al llegar?', array['Perdió la maleta', 'Se quedó sin batería', 'El hotel estaba lleno'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '一个人旅行' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '一个人旅行' and source_type = 'curated' limit 1), 2, '¿Cuál fue lo más valioso del viaje?', array['Los paisajes que vio', 'Las frutas que probó', 'Confiar en sí mismo'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '一个人旅行' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '一个人旅行' and source_type = 'curated' limit 1), 3, 'zh', '连…都…', '«Ni siquiera» o «hasta»: 连他都知道 (hasta él lo sabe).', 'Completa: 他忙得___饭都没吃。', array['把', '连', '被'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '一个人旅行' and source_type = 'curated' limit 1) and title = '连…都…' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '一个人旅行' and source_type = 'curated' limit 1), 9, 'zh', '不是…而是…', 'Sirve para corregir una idea: «no es X, sino Y».', '«No es caro, sino lejano» es…', array['不是贵，而是远', '不但贵，而且远', '虽然贵，可是远'], 0, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '一个人旅行' and source_type = 'curated' limit 1) and title = '不是…而是…' and explanation_lang = 'es');
insert into texts (title, content, language, level, source, word_count, source_type)
select '慢慢来的咖啡馆', '我家附近开了一家很特别的咖啡馆。店里没有无线网络，墙上还挂着一块牌子，写着“请慢慢喝”。老板姓林，以前在一家大公司工作，经常加班到深夜。她说，那时候自己虽然收入不错，却连好好吃一顿饭的时间都没有。辞职以后，她决定开一个让人能够停下来的地方。刚开始生意并不好，很多客人一听说不能上网，转身就走了。然而几个月后，情况慢慢发生了变化。有人来这里写信，有人带孩子来下棋，还有几位老人每天下午聚在一起聊天儿。林老板承认，赚的钱比从前少得多，房租的压力也让她睡不着觉。尽管如此，她并不后悔，因为她终于知道自己想过什么样的生活了。', 'zh', 'B2', 'original', 146, 'curated'
where not exists (select 1 from texts where title = '慢慢来的咖啡馆');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '慢慢来的咖啡馆' and source_type = 'curated' limit 1), 0, '¿Qué tiene de particular el café?', array['No tiene internet', 'Solo abre de noche', 'No cobra las bebidas'], 0, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '慢慢来的咖啡馆' and source_type = 'curated' limit 1) and position = 0 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '慢慢来的咖啡馆' and source_type = 'curated' limit 1), 1, '¿Cómo fue el negocio al principio?', array['Un éxito desde el primer día', 'Malo, muchos clientes se iban', 'Regular, solo iban niños'], 1, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '慢慢来的咖啡馆' and source_type = 'curated' limit 1) and position = 1 and explanation_lang = 'es');
insert into comprehension_questions (text_id, position, question, options, correct_index, explanation_lang)
select (select id from texts where title = '慢慢来的咖啡馆' and source_type = 'curated' limit 1), 2, '¿Qué piensa la dueña ahora?', array['Que volverá a la empresa', 'Que debe poner internet', 'Que no se arrepiente'], 2, 'es'
where not exists (select 1 from comprehension_questions where text_id = (select id from texts where title = '慢慢来的咖啡馆' and source_type = 'curated' limit 1) and position = 2 and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '慢慢来的咖啡馆' and source_type = 'curated' limit 1), 3, 'zh', '虽然…却…', '却 significa «sin embargo» y va después del sujeto, antes del verbo. Es más escrito que 可是.', '¿Dónde va 却?', array['他很忙，却他很快乐', '他很忙，他却很快乐', '却他很忙，他很快乐'], 1, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '慢慢来的咖啡馆' and source_type = 'curated' limit 1) and title = '虽然…却…' and explanation_lang = 'es');
insert into grammar_points (text_id, sentence_index, language, title, body, quiz_question, quiz_options, quiz_correct_index, explanation_lang)
select (select id from texts where title = '慢慢来的咖啡馆' and source_type = 'curated' limit 1), 9, 'zh', '尽管如此', '«A pesar de eso». Retoma lo anterior para contrastarlo y es propio de un registro más formal.', '尽管如此 significa…', array['A pesar de eso', 'Por lo tanto', 'Por ejemplo'], 0, 'es'
where not exists (select 1 from grammar_points where text_id = (select id from texts where title = '慢慢来的咖啡馆' and source_type = 'curated' limit 1) and title = '尽管如此' and explanation_lang = 'es');

-- 4) Ejercicios donde la respuesta correcta se adivinaba por ser la más larga
update comprehension_questions set options[3] = 'Un elefante descansando en medio de la selva' where id = '8fc609b8-2e67-4a65-82e5-275d37e90433';
update comprehension_questions set options[2] = 'Vomitan enseguida lo que acaban de comer' where id = '28410338-8141-40ba-a260-9c0dc5c23121';
update comprehension_questions set options[2] = 'Viajan al extranjero a visitar a sus parientes' where id = '5dd35f46-eb06-4b83-b1c3-c7850935340e';
update comprehension_questions set options[3] = 'Vuelven directo a casa para preparar el almuerzo' where id = '776ce1d2-a9bf-4356-ab08-df215520688c';
update comprehension_questions set options[2] = 'La salade au chèvre chaud' where id = '9fd5653f-adae-41cb-a449-9f11c47917e6';
update comprehension_questions set options[3] = 'Rien, ils demandent directement l''addition' where id = '2495272b-e8f3-4330-96dc-540ce6ab1619';
update comprehension_questions set options[3] = 'Éviter d''avoir à apprendre l''anglais au travail ou à l''école' where id = '2832205e-250f-42bf-8936-e0e4f77fedc0';
update comprehension_questions set options[3] = 'Il complique la vie quotidienne et ralentit l''apprentissage à l''école' where id = 'd7fbf88d-479d-41c9-990a-9097a56076e5';
update comprehension_questions set options[2] = 'C''est devenu totalement inutile à l''époque des traducteurs automatiques' where id = '440e9a7f-0bf0-402f-b790-7a97c4b3f46c';
update comprehension_questions set options[3] = 'Un par de zapatos para la escuela' where id = '43d9f9e6-0e3b-4573-b56f-9d6f2f68d637';
update comprehension_questions set options[3] = '手机应该在家里和学校被完全禁止' where id = 'a7024307-caf1-42f7-9939-03316afd649d';
update comprehension_questions set options[3] = '生活里什么都不会发生任何改变' where id = '4c63978b-c74b-4a6e-b252-14d08347dbd2';
update comprehension_questions set options[3] = '让孩子随便用手机，什么时候用、用多长时间都没有规则' where id = 'ce9fc7f6-3bf7-46f2-8485-6ee592720c8c';
update comprehension_questions set options[3] = 'Lo deja afuera jugando en el jardín' where id = '7e58e38d-60f9-493c-b808-056a8b4dd9b4';
update comprehension_questions set options[2] = 'A las seis de la tarde, antes de que anochezca' where id = '1de34de8-6cbe-41e3-90b7-355efefe0ae0';
update comprehension_questions set options[3] = 'Dass die bunten Tonnen für die meisten Haushalte viel zu klein sind' where id = 'f5e89c8c-5807-4c72-8fae-d4bac99dda12';
update comprehension_questions set options[3] = 'Einen Rabatt auf den nächsten Einkauf im selben Geschäft wie beim letzten Mal' where id = 'a42de0ef-ecb4-41b7-baf4-55d18b4a4eca';
update comprehension_questions set options[3] = 'It replaces the need for math classes, science classes and most homework' where id = 'cad01fda-f2a3-4a6d-a7e3-b0aa268388b9';
update comprehension_questions set options[3] = 'Allow students to choose which school subjects they would like to study' where id = '938075fd-cdcd-4de2-84d7-bfb05586ad38';
update comprehension_questions set options[2] = 'Coding should become the main subject and take time away from all the others' where id = 'f845400e-47fa-47da-a497-244370aa69be';
update comprehension_questions set options[3] = 'Because picking them by hand is always much cheaper than using any machine' where id = '86a4ebd9-3d2d-44ec-8790-a72f76ed3b96';
update comprehension_questions set options[2] = 'Roasting, because it takes several weeks and usually ruins a large part of the whole harvest' where id = 'b773dcf3-79c8-4304-885e-1a354396d960';
update comprehension_questions set options[3] = 'A change in the coffee''s country of origin and in the price paid to farmers' where id = '99fae7b4-8642-45f6-9149-4d5ea55c42ac';
update comprehension_questions set options[3] = 'Juega un largo partido de fútbol con sus primos' where id = '2015ef14-68ba-4d72-b8d1-b7472c279d7b';
update comprehension_questions set options[3] = 'Comer lo más barato posible cerca de casa' where id = '1b83205d-8a3f-441e-aef6-b1697cd5b6f6';
update comprehension_questions set options[3] = 'Únicamente cocinando en casa con la familia y los amigos' where id = '4eb3add3-0677-43c0-8285-be6e663bcdfc';
update comprehension_questions set options[2] = 'El teletrabajo legal con contrato y el teletrabajo ilegal sin ningún tipo de contrato' where id = '402652d8-2d24-4d39-8d5c-45085e62b26c';
update comprehension_questions set options[3] = 'Debería prohibirse en todas las empresas porque perjudica a la mayoría de los trabajadores' where id = 'e11682f0-1a82-4d95-a20e-8ff159838ce7';

-- Lecturas de dominio público con audio de LibriVox
-- Lecturas de dominio público con audio de LibriVox. Solo inserta; no borra ni cambia nada.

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



-- 5) "Le Petit Prince" sale del catálogo (no se borra): sigue protegido en Francia y Estados Unidos.
update texts set source_type = 'archived', is_public = false where title = 'Le Petit Prince — Chapitre I';

-- 6) Vaciar la caché de traducciones, que tenía errores guardados. Se vuelve a llenar sola.
delete from translations_cache;

commit;
