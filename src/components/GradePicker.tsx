import { GRADE_LABELS, GRADES, type Scope } from '../data/topics'

/** The one grade choice of the app. Changing it anywhere changes it everywhere. */
export default function GradePicker({ grade, onPick, className = '' }: { grade: Scope; onPick: (grade: Scope) => void; className?: string }) {
  return (
    <select
      aria-label="הכיתה שלי"
      title="הכיתה, לכל האפליקציה"
      value={grade}
      onChange={(e) => {
        const next = e.target.value === 'all' ? 'all' : GRADES.find((g) => String(g) === e.target.value)
        if (next && next !== grade) onPick(next)
      }}
      className={`min-h-11 shrink-0 cursor-pointer rounded-xl border-2 border-tile-edge bg-white px-2 text-sm font-bold hover:bg-tile ${className}`}
    >
      <option value="all">
        כל הכיתות
      </option>
      {GRADES.map((g) => (
        <option key={g} value={g}>
          כיתה {GRADE_LABELS[g]}
        </option>
      ))}
    </select>
  )
}

/** On end screens: play again, harder or easier. */
export function GradeAgain({ grade, onPick }: { grade: Scope; onPick: (grade: Scope) => void }) {
  return (
    <div className="flex items-center justify-center gap-2 text-sm text-ink-soft">
      <span>קשה או קל מדי? משחקים שוב ב</span>
      <GradePicker grade={grade} onPick={onPick} />
    </div>
  )
}
