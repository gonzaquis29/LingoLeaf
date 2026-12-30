'use client'

import { useState, type ComponentProps } from 'react'
import { playWord } from '@/components/Course/Exercises'
import { useCompleted } from '@/components/Course/Flow'
import { shuffledOrder } from '@/lib/shuffle'
import { SLOW } from '@/lib/voice'
import { ListenButton } from '@/components/Audio/ListenButton'
import { VoiceNotice } from '@/components/Audio/VoiceNotice'
import { Credit } from '@/components/Course/Items'
import { InteractiveText, PinyinToggle } from '@/components/Reader/InteractiveText'
import { useSpeechQueue } from '@/lib/useSpeechQueue'
import { Icon } from '@/components/Shared/Icon'
import { Word } from '@/components/Shared/Word'
import type { Language } from '@/types'
import type { RealSentence } from '@/lib/course'

/** Una línea ya separada en palabras tocables. */
export type LineText = Pick<ComponentProps<typeof InteractiveText>, 'sentences' | 'tokens' | 'glosses'>

// Diálogo o audio de escucha, con la voz del dispositivo.
export function Lines({ lines, texts, language, hidden, locked }: { lines: string[][]; texts?: LineText[]; language: Language; hidden?: boolean; locked?: boolean }) {
  const [show, setShow] = useState(!hidden)
  const [translate, setTranslate] = useState(!hidden)
  const [slow, setSlow] = useState(false)
  const player = useSpeechQueue(lines.map(([, said]) => said), language)
  const people = [...new Set(lines.map(([who]) => who))]

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 text-sm font-bold">
        <button type="button" className="lf-btn lf-btn-soft !px-4 !py-2" onClick={() => (player.playing ? player.stop() : player.play(0))}>{player.playing ? '■ Parar' : '▶ Escuchar todo'}</button>
        <button type="button" aria-pressed={slow} className="lf-chip lf-pick" onClick={() => { player.setRate(slow ? 1 : SLOW); setSlow(!slow) }}>Lento</button>
        {!locked && <button type="button" className="py-1 underline" onClick={() => setShow(!show)}>{show ? 'Ocultar texto' : 'Ver texto'}</button>}
        {show && lines.some((l) => l[2]) && <button type="button" className="py-1 underline" onClick={() => setTranslate(!translate)}>{translate ? 'Ocultar traducción' : 'Ver traducción'}</button>}
      </div>
      <VoiceNotice language={language} />
      {show && texts && language === 'zh' && <div className="mt-3"><PinyinToggle /></div>}
      {show && (
        <ul className="mt-2 flex flex-col">
          {lines.map(([who, said, translation], i) => (
            <li key={i} className="flex items-start gap-3 rounded-2xl p-3" style={{ background: player.index === i ? 'var(--accent-soft)' : undefined }}>
              <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-extrabold" style={people.indexOf(who) % 2 ? { background: 'var(--lime)', color: 'var(--accent-strong)' } : { background: 'var(--accent)', color: '#fff' }}>{who.charAt(0)}</span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold" style={{ color: 'var(--muted)' }}>{who}</p>
                {texts ? <InteractiveText {...texts[i]} language={language} nativeLanguage="es" initialVocab={{}} prefetch={false} plain /> : <p className="text-lg font-semibold leading-snug" lang={language}>{said}</p>}
                {translate && <p className="text-sm" style={{ color: 'var(--muted)' }}>{translation}</p>}
              </div>
              <button type="button" aria-label={`Escuchar: ${said}`} className="lf-round" onClick={() => player.play(i, true)}><Icon name="speaker" size={18} /></button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export interface CourseWord {
  word: string
  meaning: string
  pinyin?: string
  gender?: string
  context?: string
}

// Pocas palabras a la vez: se miran, y enseguida se recuerdan sin mirar.
export function WordGroup({ words, language }: { words: CourseWord[]; language: Language }) {
  const [turn, setTurn] = useState(-1)
  const [chosen, setChosen] = useState<string>()
  const completed = useCompleted()
  const order = shuffledOrder(`${words[0].word}-turnos`, words.length)
  const target = words[order[turn]]

  if (turn >= 0 && target)
    return (
      <div className="lf-panel">
        <p className="text-sm" style={{ color: 'var(--muted)' }}>{turn + 1} de {words.length}. ¿Cómo se dice?</p>
        <p className="mt-1 text-xl font-extrabold">{target.meaning}</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {shuffledOrder(`${target.word}-opciones`, words.length).map((i) => (
            <button key={words[i].word} type="button" disabled={chosen !== undefined} lang={language} data-state={chosen === undefined ? undefined : words[i] === target ? 'right' : chosen === words[i].word ? 'wrong' : undefined} onClick={() => { setChosen(words[i].word); void playWord(target.word, language) }} className="lf-option lf-answer px-3 py-3 text-lg font-semibold">
              <Word word={words[i].word} gender={words[i].gender} />
            </button>
          ))}
        </div>
        {chosen !== undefined && (
          <button type="button" autoFocus className="lf-btn mt-4" onClick={() => { setChosen(undefined); setTurn(turn + 1); if (turn + 1 === words.length) completed() }}>{turn + 1 === words.length ? 'Listo' : 'Siguiente'}</button>
        )}
      </div>
    )

  return (
    <div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {words.map((w) => (
          <li key={w.word} className="lf-panel flex items-start justify-between gap-2 !p-4">
            <div className="min-w-0">
              <p className="text-lg font-bold" lang={language}><Word word={w.word} gender={w.gender} /> {w.pinyin && <span className="text-base font-normal">{w.pinyin}</span>}</p>
              <p className="text-base">{w.meaning}</p>
              {w.context && w.context !== w.word && <p className="mt-1 text-sm" lang={language} style={{ color: 'var(--muted)' }}>{w.context.replace(/ ([?!:;»])/g, '\u00a0$1')}</p>}
            </div>
            <ListenButton word={w.word} language={language} />
          </li>
        ))}
      </ul>
      <button type="button" className="lf-btn mt-4" onClick={() => setTurn(0)}>{turn >= words.length ? 'Probar otra vez' : 'Probar sin mirar'}</button>
    </div>
  )
}

// Frases de Tatoeba leídas por personas. Autor y licencia van en ⓘ y en la página de créditos.
export function RealSentences({ sentences }: { sentences: RealSentence[] }) {
  const [shown, setShown] = useState<number[]>([])
  return (
    <ul className="flex flex-col gap-3">
      {sentences.map((s) => (
        <li key={s.id} className="lf-panel flex items-start gap-3 !p-4">
          <button type="button" aria-label={`Escuchar: ${s.text}`} className="lf-round" onClick={() => void new Audio(s.audio).play().catch(() => {})}><Icon name="speaker" size={18} /></button>
          <div className="min-w-0 flex-1">
            <p className="text-lg font-semibold">{s.text}</p>
            {shown.includes(s.id) ? <p className="text-base" style={{ color: 'var(--muted)' }}>{s.translation}</p> : <button type="button" className="text-sm underline" onClick={() => setShown([...shown, s.id])}>Ver traducción</button>}
          </div>
          <Credit><a className="underline" href={`https://tatoeba.org/sentences/show/${s.id}`} target="_blank" rel="noreferrer">Voz: {s.voice} ({s.license}). Texto: {s.by}, Tatoeba (CC BY 2.0 FR)</a></Credit>
        </li>
      ))}
    </ul>
  )
}
