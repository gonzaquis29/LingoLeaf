'use client'

import { useEffect, useMemo, useState, useSyncExternalStore, useTransition } from 'react'
import { saveWord, markWordKnown, removeWord, updateTranslation } from '@/app/actions/vocabulary'
import { wordLevel } from '@/lib/srs'
import { COLORS, accentBase, accentSoft, learningHighlight } from '@/lib/theme'
import { WordBubble } from '@/components/Reader/WordBubble'
import { useT } from '@/components/i18n/I18nProvider'
import type { Token } from '@/lib/tokenize'
import type { Language, WordStatus } from '@/types'

interface VocabEntry {
  id: string
  translation: string
  status: WordStatus
  repetitions: number
}

interface SessionChip {
  key: string
  word: string
}

// Pinyin sobre el texto: apagado, solo en lo que aún no sabes, o en todo. Se recuerda en este navegador.
const PINYIN_MODES = ['off', 'new', 'all'] as const
type PinyinMode = (typeof PINYIN_MODES)[number]
const PINYIN_KEY = 'lf-pinyin'
const pinyinListeners = new Set<() => void>()
function subscribePinyin(cb: () => void) {
  pinyinListeners.add(cb)
  return () => void pinyinListeners.delete(cb)
}

export function InteractiveText({
  sentences,
  tokens,
  language,
  nativeLanguage,
  textId,
  initialVocab,
  glosses,
  prefetch,
  playing,
  only,
  size,
}: {
  /** Frase que está sonando, para resaltarla. */
  playing?: number | null
  /** Modo «por frases»: muestra solo esa. */
  only?: number
  size?: number
  prefetch: boolean
  glosses: Record<string, { translation: string; pinyin?: string }>
  sentences: string[]
  tokens: Token[]
  language: Language
  nativeLanguage: Language
  textId?: string
  initialVocab: Record<string, VocabEntry>
}) {
  const t = useT()
  const [vocab, setVocab] = useState(initialVocab)
  const [activeKey, setActiveKey] = useState<string | null>(null)
  const [translations, setTranslations] = useState<Record<string, string>>(() =>
    Object.fromEntries(Object.entries(glosses).map(([word, g]) => [word, g.translation]))
  )
  const [loadingKey, setLoadingKey] = useState<string | null>(null)
  const [sessionWords, setSessionWords] = useState<SessionChip[]>([])
  const [isPending, startTransition] = useTransition()
  const pinyinMode = useSyncExternalStore(
    subscribePinyin,
    () => (localStorage.getItem(PINYIN_KEY) ?? 'off') as PinyinMode,
    () => 'off' as PinyinMode
  )
  function choosePinyin(mode: PinyinMode) {
    localStorage.setItem(PINYIN_KEY, mode)
    pinyinListeners.forEach((cb) => cb())
  }
  const accent = accentSoft(language)
  const accentStrong = accentBase(language)

  const wordTokens = useMemo(() => tokens.filter((t) => t.isWordLike), [tokens])
  const counts = useMemo(() => {
    // Palabras únicas, no apariciones: "une" dos veces en el texto es una sola palabra nueva.
    let newCount = 0
    let learningCount = 0
    let knownCount = 0
    const seen = new Set<string>()
    for (const token of wordTokens) {
      const lower = token.text.toLowerCase()
      if (seen.has(lower)) continue
      seen.add(lower)
      const entry = vocab[lower]
      if (!entry) continue
      if (entry.status === 'new') newCount++
      else if (entry.status === 'learning') learningCount++
      else knownCount++
    }
    return { newCount, learningCount, knownCount }
  }, [wordTokens, vocab])

  // Trae en segundo plano los significados que faltan, para que al tocar ya estén.
  useEffect(() => {
    if (!prefetch) return
    const stop = new AbortController()
    const pending = [...new Set(tokens.filter((tok) => tok.isWordLike).map((tok) => tok.text.toLowerCase()))]
      .filter((w) => glosses[w] === undefined && !initialVocab[w])
    let next = 0
    async function worker() {
      while (next < pending.length && !stop.signal.aborted) {
        const word = pending[next++]
        const res = await fetch(`/api/translate?word=${encodeURIComponent(word)}&from=${language}&to=${nativeLanguage}`, { signal: stop.signal })
        if (!res.ok) return stop.abort() // cuota agotada o sin sesión: no insistir
        const data = await res.json()
        setTranslations((t) => (word in t ? t : { ...t, [word]: data.translation ?? '' }))
      }
    }
    for (let i = 0; i < 4; i++) worker().catch(() => {})
    return () => stop.abort()
    // Solo al abrir la lectura.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [textId])

  async function handleTap(token: Token, key: string) {
    if (activeKey === key) {
      setActiveKey(null)
      return
    }
    setActiveKey(key)
    const lower = token.text.toLowerCase()

    const existing = vocab[lower]
    if (existing) {
      pushSession(key, token.text)
      return
    }
    if (translations[lower] !== undefined) {
      pushSession(key, token.text)
      return
    }

    setLoadingKey(key)
    try {
      const res = await fetch(
        `/api/translate?word=${encodeURIComponent(token.text)}&from=${language}&to=${nativeLanguage}`
      )
      const data = await res.json()
      setTranslations((t) => ({ ...t, [lower]: data.translation ?? '' }))
      pushSession(key, token.text)
    } finally {
      setLoadingKey(null)
    }
  }

  // Cerrar la burbuja al clickear afuera — antes solo se cerraba tocando la misma palabra otra vez.
  useEffect(() => {
    if (!activeKey) return
    function handleOutsideClick(e: MouseEvent) {
      const target = e.target as HTMLElement
      if (!target.closest(`[data-word-key="${activeKey}"]`)) {
        setActiveKey(null)
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') setActiveKey(null)
    }
    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [activeKey])

  function pushSession(key: string, word: string) {
    setSessionWords((s) => (s.find((w) => w.key === key) ? s : [...s, { key, word }]))
  }

  // Los cambios se ven al instante; si el servidor falla, se deshacen.
  function setEntry(lower: string, entry: VocabEntry | undefined) {
    setVocab((v) => {
      const next = { ...v }
      if (entry) next[lower] = entry
      else delete next[lower]
      return next
    })
  }

  function persist(token: Token, status: 'new' | 'known', action: typeof saveWord) {
    const lower = token.text.toLowerCase()
    const previous = vocab[lower]
    const translation = previous?.translation || translations[lower]
    if (!translation) return
    const entry: VocabEntry = { id: previous?.id ?? '', translation, status, repetitions: status === 'known' ? 4 : 0 }
    setEntry(lower, entry)

    startTransition(async () => {
      const result = await action({
        word: token.text,
        translation,
        context: sentences[token.sentenceIndex],
        language,
        textId,
      }).catch(() => ({ id: undefined }))
      setEntry(lower, result.id ? { ...entry, id: result.id } : previous)
    })
  }

  function handleEdit(token: Token, value: string) {
    const lower = token.text.toLowerCase()
    const entry = vocab[lower]
    if (!entry) {
      setTranslations((t) => ({ ...t, [lower]: value }))
      return
    }
    setEntry(lower, { ...entry, translation: value })
    startTransition(async () => {
      const result = await updateTranslation(entry.id, value).catch(() => ({ error: true }))
      if (result.error) setEntry(lower, entry)
    })
  }

  function handleRemove(token: Token, key: string) {
    const lower = token.text.toLowerCase()
    const entry = vocab[lower]
    if (!entry) return
    setEntry(lower, undefined)
    setSessionWords((s) => s.filter((w) => w.key !== key))

    startTransition(async () => {
      const result = await removeWord(entry.id).catch(() => ({ error: true }))
      if (result.error) setEntry(lower, entry)
    })
  }

  return (
    <div>
      {/* AC del aprendizaje "el Lector no puede sentirse vacío": progreso siempre visible, pero en una
          sola franja compacta para que el texto empiece pronto. Cada contador lleva una muestra de cómo
          se ve esa marca en el texto, así que no hace falta una leyenda aparte. */}
      <div
        className={`mb-4 flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl px-4 py-3 text-[13.5px] ${only === undefined ? 'flex' : 'hidden'}`}
        style={{ background: accent, color: COLORS.ink }}
      >
        {[
          { status: 'new' as const, value: counts.newCount, label: t(counts.newCount === 1 ? 'reader_stat_new_one' : 'reader_stat_new') },
          { status: 'learning' as const, value: counts.learningCount, label: t(counts.learningCount === 1 ? 'reader_stat_learning_one' : 'reader_stat_learning') },
          { status: 'known' as const, value: counts.knownCount, label: t(counts.knownCount === 1 ? 'reader_stat_known_one' : 'reader_stat_known') },
        ].map((stat) => (
          <span key={stat.status} className="flex items-center gap-1.5">
            <MarkSample status={stat.status} />
            <strong className="font-jakarta">{stat.value}</strong>
            <span style={{ color: '#3A3D42' }}>{stat.label}</span>
          </span>
        ))}
        <span className="basis-full text-[13px] sm:ml-auto sm:basis-auto" style={{ color: '#3A3D42' }}>
          {t('reader_hint')}
        </span>
      </div>

      {sessionWords.length > 0 && only === undefined && (
        <div className="mb-4 flex flex-wrap items-center gap-2 px-1">
          <span className="text-[13px]" style={{ color: COLORS.muted }}>
            {t('reader_session_label')}
          </span>
          {sessionWords.map((chip) => {
            // El punto sigue el estado actual de la palabra: gris si solo la consultaste, y cambia
            // cuando la guardas o la marcas como conocida.
            const status = vocab[chip.word.toLowerCase()]?.status
            const dot =
              status === 'known'
                ? COLORS.stateKnown
                : status === 'learning'
                  ? COLORS.stateLearning
                  : status === 'new'
                    ? COLORS.stateNew
                    : '#B4B7BD'
            return (
              <span
                key={chip.key}
                className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold"
                style={{ background: COLORS.mossSoft, color: COLORS.ink }}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: dot }} aria-hidden="true" />
                {chip.word}
              </span>
            )
          })}
        </div>
      )}

      {language === 'zh' && (
        <div className="mb-3 flex flex-wrap items-center gap-2 text-sm" role="group" aria-label="Pinyin">
          <span>Pinyin:</span>
          {PINYIN_MODES.map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => choosePinyin(mode)}
              aria-pressed={pinyinMode === mode}
              className="rounded-full px-3 py-1 font-semibold"
              style={{ border: '1px solid rgba(20,24,28,0.2)', background: pinyinMode === mode ? accent : '#fff' }}
            >
              {t(mode === 'off' ? 'pinyin_off' : mode === 'new' ? 'pinyin_new' : 'pinyin_all')}
            </button>
          ))}
        </div>
      )}

      <p
        lang={language}
        className={only === undefined ? 'leading-[2.1]' : 'text-center font-bold leading-[1.6]'}
        style={{ color: COLORS.ink, fontSize: size ?? 20 }}
      >
        {tokens.map((token, i) => {
          if (only !== undefined && token.sentenceIndex !== only) return null
          const key = `${token.sentenceIndex}-${i}`
          if (!token.isWordLike) return <span key={key} className={playing === token.sentenceIndex && token.text.trim() ? 'lf-playing' : undefined}>{token.text}</span>

          const lower = token.text.toLowerCase()
          const entry = vocab[lower]
          const isActive = activeKey === key
          // En francés, «J’» y «ai» van pegados: sin margen entre ellos.
          const elided = /['’]$/.test(token.text)
          const afterElision = /['’]$/.test(tokens[i - 1]?.text ?? '')
          const translation = entry?.translation || translations[lower]

          // Nueva = resaltado rojizo con subrayado; aprendiendo = degradado que se aclara con cada nivel;
          // conocida = sin marca. Una palabra que nunca tocaste solo reacciona al pasar el cursor.
          let highlight: string | undefined
          let underline: string | undefined
          if (entry?.status === 'new') {
            highlight = COLORS.stateNewSoft
            underline = COLORS.stateNew
          } else if (entry?.status === 'learning') {
            highlight = learningHighlight(wordLevel(entry.repetitions))
            underline = COLORS.stateLearning
          }

          return (
            <span key={key} className={playing === token.sentenceIndex ? 'lf-playing' : undefined} data-word-key={key}>
              <span
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                data-marked={highlight ? '' : undefined}
                onClick={() => handleTap(token, key)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleTap(token, key)
                  }
                }}
                className="lf-word"
                style={{
                  background: highlight,
                  ...(elided && { paddingRight: 0 }),
                  ...(afterElision && { paddingLeft: 0 }),
                  boxShadow: isActive
                    ? `0 0 0 2px ${accentStrong}`
                    : underline
                      ? `inset 0 -2px 0 ${underline}`
                      : undefined,
                  color: COLORS.ink,
                }}
              >
                {language === 'zh' && glosses[lower]?.pinyin && (pinyinMode === 'all' || (pinyinMode === 'new' && entry?.status !== 'known')) ? (
                  <ruby>
                    {token.text}
                    <rt style={{ fontSize: '0.5em' }}>{glosses[lower].pinyin!.split(' / ')[0]}</rt>
                  </ruby>
                ) : (
                  token.text
                )}
              </span>
              {isActive && (
                <WordBubble
                  word={token.text}
                  language={language}
                  translation={translation}
                  pinyin={glosses[lower]?.pinyin}
                  dictionary={entry && glosses[lower] && glosses[lower].translation !== entry.translation ? glosses[lower].translation : undefined}
                  onEdit={(value) => handleEdit(token, value)}
                  loading={loadingKey === key}
                  level={entry?.status === 'learning' ? wordLevel(entry.repetitions) : undefined}
                  status={entry?.status}
                  onSave={!entry && translation ? () => persist(token, 'new', saveWord) : undefined}
                  onMarkKnown={entry?.status !== 'known' && translation ? () => persist(token, 'known', markWordKnown) : undefined}
                  onRemove={entry ? () => handleRemove(token, key) : undefined}
                  saving={isPending}
                />
              )}
            </span>
          )
        })}
      </p>
    </div>
  )
}

// Muestra en miniatura de cómo se marca cada estado en el texto (misma regla que las palabras).
function MarkSample({ status }: { status: WordStatus }) {
  const style =
    status === 'new'
      ? { background: COLORS.stateNewSoft, boxShadow: `inset 0 -2px 0 ${COLORS.stateNew}` }
      : status === 'learning'
        ? { background: learningHighlight(2), boxShadow: `inset 0 -2px 0 ${COLORS.stateLearning}` }
        : { boxShadow: 'inset 0 0 0 1px rgba(20,24,28,0.18)' }
  return (
    <span aria-hidden="true" className="rounded px-1 text-[12px] font-semibold leading-[18px]" style={{ ...style, color: COLORS.ink }}>
      Aa
    </span>
  )
}
