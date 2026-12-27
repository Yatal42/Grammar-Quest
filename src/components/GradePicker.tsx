import { GRADE_LABELS, GRADES, type Grade } from '../data/topics'

/** The one grade choice of the app. Changing it anywhere changes it everywhere. */
export default function GradePicker({ grade, onPick, className = '' }: { grade: Grade; onPick: (grade: Grade) => void; className?: string }) {
  return (
    <select
      aria-label="הכיתה שלי"
      title="הכיתה, לכל האפליקציה"
      value={grade}
      onChange={(e) => {
        const next = GRADES.find((g) => String(g) === e.target.value)
        if (next && next !== grade) onPick(next)
      }}
      className={`min-h-11 shrink-0 cursor-pointer rounded-xl border border-white/20 bg-white/10 px-2 text-sm font-bold hover:bg-white/20 ${className}`}
    >
      {GRADES.map((g) => (
        <option key={g} value={g} className="text-black">
          כיתה {GRADE_LABELS[g]}
        </option>
      ))}
    </select>
  )
}

/** On end screens: play again, harder or easier. */
export function GradeAgain({ grade, onPick }: { grade: Grade; onPick: (grade: Grade) => void }) {
  return (
    <div className="flex items-center justify-center gap-2 text-sm text-white/75">
      <span>קשה או קל מדי? משחקים שוב ב</span>
      <GradePicker grade={grade} onPick={onPick} />
    </div>
  )
}
