# Traspaso: contenido y currículo (27-12-2026)

## Pedido vigente
- El contenido se siente muy pobre: llenar el currículo y meterlo en la app, empezando por francés A1 y chino HSK 1 (lección explicada, sonidos y pinyin/tonos, vocabulario, varias lecturas o diálogos, ejercicios variados), con mucho más volumen.
- "Debe ser real": material de hablantes reales con licencia libre verificada y atribución. Lo que redacte Claude (explicaciones) se marca como tal.
- Se puede tomar ideas de funcionamiento de Busuu y Duolingo (sin copiar contenido ni marca), de wikis y recursos gratuitos. Sin APIs de pago ni modelos de ML pesados.
- Pendiente de evaluar: quitar el traductor externo de respaldo (MyMemory, lib/translate.ts) si los diccionarios locales bastan, y decir qué se pierde.
- El audio es en vivo desde Wikimedia Commons (palabras) y archive.org (lecturas): decirlo.
- Todo lo que sea SQL lo ejecuta el dueño: dejar un solo archivo. supabase/audio_lecturas.sql aún no está ejecutado.

## Estado
- docs/Curriculo-LingoLeaf.html: propuesta, sin aprobar. docs/Requisitos-LingoLeaf.html: requisitos.
- scripts/build-course.mjs → content/course/sentences.json: primera recolección de Tatoeba, incompleta. Francés trae 16-26 oraciones por unidad, sin revisar (hay algunas poco aptas, p. ej. "Je suis armé"; y traducciones voseantes). Chino casi vacío: el filtro has_audio + traducción al español + script Hans es demasiado estricto; probar traducción en inglés o sin exigir audio.
- Los audios de Tatoeba tienen licencias por autor (muchas CC BY-NC: solo uso no comercial). Texto CC BY 2.0 FR.
- Vikidia (fr.vikidia.org, CC BY-SA) sirve para lecturas simples en francés.
- docs/estudiar-hoy.patch: pantalla "Estudiar hoy" en pausa, sin aplicar (git apply).
- Los diccionarios de data/dict ya están generados (ver data/dict/LICENCIAS.md).
