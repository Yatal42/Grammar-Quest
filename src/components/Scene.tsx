import type { ReactNode } from 'react'
import type { Place } from '../data/mysteries'

const PLACES: Record<Place, ReactNode> = {
  kitchen: (
    <>
      <path d="M0 0h390v420H0z" fill="#FFE1C0" />
      <path d="M0 320h390v100H0z" fill="#FFC48F" />
      <path d="M34 124h92v84H34z" fill="#8EDCF5" />
      <path d="M34 180c30-20 60-16 92-2v30H34z" fill="#7FD48E" />
      <path d="M34 124h92v84H34zM80 124v84M34 166h92" fill="none" stroke="#fff" strokeWidth="8" />
      <path d="M20 262h170v16H20zM38 278h14v84H38zM158 278h14v84h-14z" fill="#B9653A" />
      <path d="M64 250h82l-10 12H74z" fill="#fff" />
      <path d="M92 247h.1M108 245h.1M122 248h.1" stroke="#FF6FA3" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  garden: (
    <>
      <path d="M0 0h390v420H0z" fill="#BFEBFA" />
      <circle cx="330" cy="104" r="30" fill="#FFD95A" />
      <path d="M0 296c110-46 260-40 390 0v124H0z" fill="#9BE0A5" />
      <path d="M66 326V214h22v112z" fill="#A8683F" />
      <path d="M77 100c44 0 68 28 62 62 14 40-30 64-62 58-34 8-76-16-62-58-6-34 18-62 62-62z" fill="#3FAE6B" />
      <path d="M50 150h.1M104 138h.1M84 184h.1M46 190h.1" stroke="#FF6B4A" strokeWidth="13" strokeLinecap="round" />
      <path d="M222 316v-62l12-12 12 12v62zM262 312v-62l12-12 12 12v62zM302 312v-62l12-12 12 12v62zM342 314v-62l12-12 12 12v62z" fill="#fff" />
      <path d="M0 330c90-34 240-34 390-8v98H0z" fill="#6CC981" />
      <path d="M150 356h.1M206 346h.1M372 350h.1" stroke="#FF6FA3" strokeWidth="11" strokeLinecap="round" />
      <path d="M178 350h.1M20 352h.1" stroke="#fff" strokeWidth="11" strokeLinecap="round" />
    </>
  ),
  class: (
    <>
      <path d="M0 0h390v420H0z" fill="#D9F0E4" />
      <path d="M0 320h390v100H0z" fill="#F3C98B" />
      <path d="M92 86h212v118H92z" fill="#2E7D64" stroke="#B9653A" strokeWidth="10" strokeLinejoin="round" />
      <path d="M116 118h84M116 144h54" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <path d="M20 268h150v14H20zM34 282h12v84H34zM144 282h12v84h-12z" fill="#B9653A" />
      <path d="M44 254h54v14H44zM50 240h54v14H50z" fill="#FF6B4A" />
      <path d="M50 240h54v14H50z" fill="#22B8CF" />
      <path d="M350 92a26 26 0 1 0 .1 0z" fill="#fff" stroke="#1B2257" strokeWidth="5" />
      <path d="M350 104v15l10 6" fill="none" stroke="#1B2257" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  street: (
    <>
      <path d="M0 0h390v420H0z" fill="#D8CCFF" />
      <circle cx="322" cy="96" r="28" fill="#FFF1B8" />
      <path d="M0 330V170h84v160zM96 330V120h96v210zM204 330V190h80v140zM296 330V150h94v180z" fill="#9D8CFF" />
      <path d="M20 196h16v20H20zM50 196h16v20H50zM20 236h16v20H20zM116 148h18v22h-18zM152 148h18v22h-18zM116 194h18v22h-18zM224 214h16v20h-16zM252 214h16v20h-16zM316 178h18v22h-18zM350 178h18v22h-18zM350 222h18v22h-18z" fill="#FFE58A" />
      <path d="M0 322h390v98H0z" fill="#7F9BE8" />
      <path d="M20 380h50M110 380h50M200 380h50M290 380h50" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      <path d="M60 340V206c0-14 26-14 26 0" fill="none" stroke="#1B2257" strokeWidth="7" strokeLinecap="round" />
      <circle cx="86" cy="214" r="10" fill="#FFF1B8" />
    </>
  ),
}

const BUNTING = (
  <>
    <path d="M0 70c60 26 130 26 195 0 65 26 135 26 195 0" fill="none" stroke="#1B2257" strokeWidth="3" />
    <path d="M20 77l26 7-17 22z" fill="#FF6B4A" />
    <path d="M66 87l28 2-15 23z" fill="#2FBF8F" />
    <path d="M114 89l28-4-11 25z" fill="#9D8CFF" />
    <path d="M218 78l27 6-17 22z" fill="#22B8CF" />
    <path d="M264 87l28 2-15 23z" fill="#FF6FA3" />
    <path d="M312 89l28-4-11 25z" fill="#2FBF8F" />
  </>
)

const SIDES: Record<Place, string> = {
  kitchen: 'linear-gradient(#FFE1C0 78%, #FFC48F 78%)',
  garden: 'linear-gradient(#BFEBFA 80%, #6CC981 80%)',
  class: 'linear-gradient(#D9F0E4 78%, #F3C98B 78%)',
  street: 'linear-gradient(#D8CCFF 78%, #7F9BE8 78%)',
}

export default function Scene({ place, festive = false, low = false, children, className = '' }: { place: Place; festive?: boolean; low?: boolean; children?: ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: SIDES[place] }}>
      <svg aria-hidden="true" viewBox={low ? '0 150 390 190' : '0 0 390 410'} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        {PLACES[place]}
      </svg>
      {festive && place === 'kitchen' && (
        <svg aria-hidden="true" viewBox="0 66 390 50" preserveAspectRatio="none" className="absolute inset-x-0 top-[calc(max(0.5rem,env(safe-area-inset-top))+2.75rem)] h-10 w-full">
          {BUNTING}
        </svg>
      )}
      {children}
    </div>
  )
}
