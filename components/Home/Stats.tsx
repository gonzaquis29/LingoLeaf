'use client'

import { useDone } from '@/components/Course/Done'
import { useGoal } from '@/components/Home/Today'

export function LessonsDone({ ids }: { ids: string[] }) {
  const done = useDone()
  return <>{ids.filter((id) => done.includes(id)).length}<span className="text-lg" style={{ color: 'var(--muted)' }}> de {ids.length}</span></>
}

export function WeekBars({ days }: { days: { day: string; label: string; points: number; future: boolean; today: boolean }[] }) {
  const goal = useGoal()
  const max = Math.max(goal * 1.15, ...days.map((d) => d.points))
  return (
    <div className="relative mt-10">
      <div className="pointer-events-none absolute inset-x-0 border-t border-dashed" style={{ bottom: 24 + (goal / max) * 130, borderColor: 'var(--muted)' }}><span className="absolute -top-5 right-0 text-xs" style={{ color: 'var(--muted)' }}>meta {goal}</span></div>
      <ul className="flex items-end gap-2 sm:gap-3">
        {days.map((d) => (
          <li key={d.day} title={`${d.label}: ${d.points} puntos`} className="flex flex-1 flex-col items-center justify-end">
            <span className="text-xs font-bold">{d.points || ''}<span className="sr-only"> puntos, {d.label}</span></span>
            <span className="w-full max-w-10 rounded-t-md" style={{ height: d.future ? 0 : Math.max(3, (d.points / max) * 130), background: d.points >= goal ? 'var(--accent)' : d.points ? '#5fa38a' : 'var(--line)' }} />
            <span className="h-6 pt-1 text-xs" style={{ fontWeight: d.today ? 800 : 400, color: d.today ? 'var(--ink)' : 'var(--muted)' }}>{'DLMMJVS'[new Date(`${d.day}T12:00:00Z`).getUTCDay()]}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
