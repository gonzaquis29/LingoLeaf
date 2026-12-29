import { Select } from '@/components/Shared/Field'
import { languageName, levelLabel, OFFERED } from '@/lib/languages'
import { t } from '@/lib/i18n/t'
import type { Language } from '@/types'

export function TextOptions({ language }: { language: Language }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Select name="language" label="Idioma del texto" defaultValue={language}>
        {[...new Set([...OFFERED, language])].map((l) => <option key={l} value={l}>{languageName(l)}</option>)}
      </Select>
      <Select name="level" label={t('library_level')} defaultValue="auto">
        <option value="auto">{t('add_level_auto')}</option>
        {['A1', 'A2', 'B1', 'B2', 'C1'].map((l) => <option key={l} value={l}>{levelLabel(l, language)}</option>)}
      </Select>
    </div>
  )
}
