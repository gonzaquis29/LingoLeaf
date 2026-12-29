'use client'

import { Fragment, useMemo, useState, type ComponentProps } from 'react'
import Link from 'next/link'
import { InteractiveText } from '@/components/Reader/InteractiveText'
import { Photo } from '@/components/Shared/Photo'
import { VoiceNotice } from '@/components/Audio/VoiceNotice'
import { useSpeechQueue } from '@/lib/useSpeechQueue'

const SIZES = [18, 21, 25]

type TextProps = Omit<ComponentProps<typeof InteractiveText>, 'playing' | 'only' | 'size'>

// Lectura sin distracciones: texto completo o frase por frase, con audio que señala por dónde va.
export function ReadingView({ header, cover, audio, children, ...text }: TextProps & { header: React.ReactNode; cover: string; audio?: React.ReactNode; children?: React.ReactNode }) {
  const { sentences, tokens, language, glosses } = text
  const [mode, setMode] = useState<'text' | 'sentences'>('text')
  const [size, setSize] = useState(1)
  const [at, setAt] = useState(0)
  const [slow, setSlow] = useState(false)
  const player = useSpeechQueue(sentences, language)
  const single = mode === 'sentences'
  const position = player.index ?? (single ? at : 0)
  const progress = sentences.length ? (100 * (position + (single || player.playing ? 1 : 0))) / sentences.length : 0

  const words = useMemo(
    () => [...new Set(tokens.filter((t) => t.sentenceIndex === at && t.isWordLike).map((t) => t.text.toLowerCase()))].filter((w) => glosses[w]?.translation),
    [tokens, at, glosses]
  )

  function change(next: 'text' | 'sentences') {
    player.stop()
    setMode(next)
  }
  function move(step: number) {
    player.stop()
    setAt((n) => Math.min(sentences.length - 1, Math.max(0, n + step)))
  }
  function speed() {
    player.setRate(slow ? 1 : 0.75)
    player.stop()
    setSlow(!slow)
  }

  return (
    <div className="min-w-0 flex-1">
      <div className="sticky top-0 z-20 bg-white">
        <div className="flex items-center justify-between gap-3 py-3">
          <Link href="/library" aria-label="Salir de la lectura" className="lf-round !bg-white text-lg">✕</Link>
          <div role="group" aria-label="Cómo leer" className="flex rounded-full p-1" style={{ background: 'var(--accent-soft)' }}>
            {(['text', 'sentences'] as const).map((m) => (
              <button key={m} type="button" aria-pressed={mode === m} onClick={() => change(m)} className="rounded-full px-4 py-2.5 text-sm font-bold" style={mode === m ? { background: '#fff', color: 'var(--accent)' } : { color: 'var(--muted)' }}>
                {m === 'text' ? 'Texto' : 'Por frases'}
              </button>
            ))}
          </div>
          <button type="button" aria-label="Cambiar tamaño de letra" onClick={() => setSize((size + 1) % SIZES.length)} className="h-[42px] w-[42px] text-lg font-extrabold">Aa</button>
        </div>
        <div className="h-[3px]" style={{ background: 'var(--accent-soft)' }}><i className="block h-full" style={{ width: `${progress}%`, background: 'var(--accent)' }} /></div>
      </div>

      <div className="pt-5">
        {!single && (
          <>
            <Photo src={cover} eager sizes="(min-width: 1024px) 900px, 100vw" className="mb-4 h-[190px] w-full rounded-3xl object-cover lg:h-[260px]" />
            {header}
            {audio}
            <VoiceNotice language={language} />
          </>
        )}
        {single && <p className="mb-4 text-center text-sm" style={{ color: 'var(--muted)' }}>Frase {at + 1} de {sentences.length}</p>}

        <InteractiveText {...text} playing={player.index} only={single ? at : undefined} size={SIZES[size] + (single ? 6 : 0)} />

        {single && (
          <div className="mx-auto max-w-[520px]">
            <div className="my-6 flex items-center justify-center gap-3">
              <button type="button" aria-label="Escuchar la frase" className="flex h-[72px] w-[72px] items-center justify-center rounded-full text-2xl text-white" style={{ background: 'var(--accent)' }} onClick={() => (player.playing ? player.stop() : player.play(at, true))}>
                {player.playing ? '■' : '▶'}
              </button>
              <button type="button" onClick={speed} aria-pressed={slow} className="lf-chip">{slow ? '0,75×' : '1×'}</button>
            </div>
            {words.length > 0 && (
              <div className="rounded-[18px] p-4" style={{ background: 'var(--accent-soft)' }}>
                <b className="mb-1 block text-sm">Palabra por palabra</b>
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-base">
                  {words.map((w) => (
                    <Fragment key={w}>
                      <dt className="font-bold" lang={language}>{w}</dt>
                      <dd style={{ color: 'var(--muted)' }}>{glosses[w].translation}</dd>
                    </Fragment>
                  ))}
                </dl>
              </div>
            )}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button type="button" className="lf-btn lf-btn-soft" disabled={at === 0} onClick={() => move(-1)}>← Anterior</button>
              <button type="button" className="lf-btn" disabled={at >= sentences.length - 1} onClick={() => move(1)}>Siguiente →</button>
            </div>
          </div>
        )}
        {!single && children}
      </div>

      {!single && (
        <div className="sticky bottom-3 z-10 mt-5 flex items-center gap-3 rounded-[22px] px-4 py-3 text-white" style={{ background: 'var(--accent-strong)' }}>
          <button type="button" aria-label={player.playing ? 'Pausar' : 'Escuchar el texto'} onClick={() => { if (player.playing) { setAt(player.index ?? 0); player.stop() } else player.play(at) }} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg" style={{ background: 'var(--lime)', color: 'var(--accent-strong)' }}>
            {player.playing ? '❚❚' : '▶'}
          </button>
          <div className="min-w-0 flex-1">
            <div className="h-1.5 overflow-hidden rounded-full bg-white/20"><i className="block h-full" style={{ width: `${progress}%`, background: 'var(--lime)' }} /></div>
            <small className="mt-1 block text-xs">Frase {position + 1} de {sentences.length}</small>
          </div>
          <button type="button" onClick={speed} aria-pressed={slow} className="rounded-full border border-white/30 px-4 py-2.5 text-sm font-bold">{slow ? '0,75×' : '1×'}</button>
        </div>
      )}
    </div>
  )
}
