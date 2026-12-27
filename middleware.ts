import { next } from '@vercel/functions'

export const config = {
  matcher: ['/', '/grammar', '/grammar/:path*', '/grammer', '/grammer/:path*'],
}

const COOKIE_NAME = 'gq_access'
const COOKIE_MAX_AGE = 90 * 24 * 60 * 60
const BASE = '/grammar'
const LEGACY = '/grammer'
const FAIL_DELAY_MS = 800

const encoder = new TextEncoder()

async function hmacHex(key: string, message: string): Promise<string> {
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    encoder.encode(key),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const sig = await crypto.subtle.sign('HMAC', cryptoKey, encoder.encode(message))
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, '0')).join('')
}

async function safeEqual(a: string, b: string): Promise<boolean> {
  const key = crypto.getRandomValues(new Uint8Array(32)).join(',')
  const [ha, hb] = await Promise.all([hmacHex(key, a), hmacHex(key, b)])
  let diff = 0
  for (let i = 0; i < ha.length; i++) diff |= ha.charCodeAt(i) ^ hb.charCodeAt(i)
  return diff === 0
}

function getSettings() {
  const code = process.env.ACCESS_CODE?.trim()
  if (!code) return null
  const secret = process.env.ACCESS_SECRET?.trim() || `gq-derived:${code}`
  return { code, secret }
}

function expectedToken(code: string, secret: string): Promise<string> {
  return hmacHex(secret, code)
}

function readCookie(request: Request, name: string): string | null {
  const header = request.headers.get('cookie')
  if (!header) return null
  for (const part of header.split(';')) {
    const idx = part.indexOf('=')
    if (idx === -1) continue
    if (part.slice(0, idx).trim() === name) return decodeURIComponent(part.slice(idx + 1).trim())
  }
  return null
}

/** The page is served before the app's bundle, so its creatures are drawn here as well. */
function creature(size: number, body: string): string {
  return `<svg width="${size}" height="${size}" viewBox="0 0 140 140" aria-hidden="true">${body}</svg>`
}
const legs = (d: string) => `<path d="${d}" fill="none" stroke="#1b2257" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`
const eye = (x: number, y: number, r: number, pupil: number) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x + 2}" cy="${y + 2}" r="${pupil}" fill="#1b2257"/>`

const CREATURES = [
  creature(76, `${legs('M74 84v46h16M106 84v46h16')}<path d="M8 58L58 14v24h66v46H58v24z" fill="#ff6b4a" stroke="#ff6b4a" stroke-width="6" stroke-linejoin="round"/>${eye(72, 56, 11, 5)}${eye(98, 56, 11, 5)}${legs('M72 74h22')}`),
  creature(112, `${legs('M50 112v18H38M90 112v18h12')}<circle cx="70" cy="64" r="56" fill="#ff6fa3"/><path d="M26 66h88c0 28-20 42-44 42S26 94 26 66z" fill="#1b2257"/><path d="M38 66h16v13H38zM86 66h16v13H86z" fill="#fff"/>${eye(52, 40, 12, 5)}${eye(88, 40, 12, 5)}`),
  creature(76, `${legs('M56 112v18H44M84 112v18h12M92 68l28 32')}<path d="M40 40c0-36 60-36 60 0v62c0 18-60 18-60 0z" fill="#2fbf8f" stroke="#2fbf8f" stroke-width="6"/>${eye(70, 48, 26, 10)}${legs('M58 92c6 6 18 6 24 0')}`),
].join('')

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function gatePage(message: string | null, configured: boolean, status: number): Response {
  const form = configured
    ? `<form method="post" action="${BASE}/unlock" autocomplete="off">
        <label for="code">קוד הכניסה שקיבלתם מהמורה</label>
        <input id="code" name="code" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="12" autocomplete="off" required autofocus />
        <button type="submit">כניסה למשחק</button>
      </form>`
    : ''
  const note = message ? `<p class="msg" role="alert">${message}</p>` : ''
  const html = `<!doctype html>
<html lang="he" dir="rtl">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="robots" content="noindex, nofollow" />
<title>Grammar Quest</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 140 140'><circle cx='70' cy='64' r='58' fill='%239D8CFF'/><path d='M26 66h88c0 28-20 42-44 42S26 94 26 66z' fill='%231B2257'/><path d='M38 66h16v13H38zM86 66h16v13H86z' fill='white'/><circle cx='50' cy='42' r='13' fill='white'/><circle cx='90' cy='42' r='13' fill='white'/><circle cx='53' cy='43' r='6' fill='%231B2257'/><circle cx='87' cy='43' r='6' fill='%231B2257'/></svg>" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700;800&family=Secular+One&display=swap" rel="stylesheet" />
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;min-height:100dvh;display:flex;align-items:center;justify-content:center;padding:16px;font-family:"Rubik",system-ui,sans-serif;color:#1b2257;background:#dfe6ff}
main{width:100%;max-width:400px}
.crew{display:flex;align-items:flex-end;justify-content:center;gap:8px;direction:ltr}
.crew svg{display:block;margin-bottom:-6px}
.card{background:#fff;border-radius:24px;padding:28px 20px 20px;text-align:center}
h1{margin:0;font-family:"Secular One","Rubik",system-ui,sans-serif;font-size:36px;font-weight:400;line-height:1.1;direction:ltr}
.sub{margin:8px 0 24px;color:#535d8c;line-height:1.45}
label{display:block;margin-bottom:8px;font-weight:700}
input{width:100%;min-height:60px;padding:8px;border:2px solid #c5cdee;border-radius:12px;font:inherit;font-size:30px;font-weight:700;letter-spacing:.3em;text-align:center;direction:ltr;color:#1b2257;background:#e6eafb}
input:focus-visible,button:focus-visible{outline:3px solid #1b2257;outline-offset:2px}
button{margin-top:16px;width:100%;min-height:56px;padding:8px 20px;border:0;border-bottom:6px solid #c98500;border-radius:12px;font:inherit;font-size:20px;font-weight:800;color:#1b2257;background:#ffc21a;cursor:pointer}
button:hover{filter:brightness(1.03)}
button:active{transform:translateY(2px);border-bottom-width:4px}
.msg{margin:0 0 16px;padding:12px;border-radius:12px;background:#ffd9cf;color:#a8263e;font-weight:700}
</style>
</head>
<body>
<main>
<div class="crew">${CREATURES}</div>
<div class="card">
<h1>Grammar Quest</h1>
<p class="sub">הטעויות ברחו מספר הדקדוק. עם הקוד של הכיתה יוצאים לתפוס אותן.</p>
${note}
${form}
</div>
</main>
</body>
</html>`
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex, nofollow',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'no-referrer',
    },
  })
}

function redirect(location: string, status: number, cookies: string[] = []): Response {
  const headers = new Headers({
    Location: location,
    'Cache-Control': 'private, no-store',
  })
  for (const cookie of cookies) headers.append('Set-Cookie', cookie)
  return new Response(null, { status, headers })
}

function accessCookie(token: string): string {
  return `${COOKIE_NAME}=${token}; Path=/; Max-Age=${COOKIE_MAX_AGE}; HttpOnly; Secure; SameSite=Lax`
}

function isUnder(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`)
}

function isUnlockPath(pathname: string): boolean {
  return (
    pathname === `${BASE}/unlock` ||
    pathname === `${BASE}/unlock/` ||
    pathname === `${LEGACY}/unlock` ||
    pathname === `${LEGACY}/unlock/`
  )
}

function safeNext(raw: string | null): string {
  const fallback = `${BASE}/`
  if (raw == null || raw.length === 0 || raw.length > 2048) return fallback
  let value = raw
  if (value.includes('%')) {
    try {
      value = decodeURIComponent(value)
    } catch {
      return fallback
    }
  }
  if (!value.startsWith(BASE)) return fallback
  const queryAt = value.indexOf('?')
  const path = queryAt === -1 ? value : value.slice(0, queryAt)
  const rest = path.slice(BASE.length)
  if (rest !== '' && !rest.startsWith('/')) return fallback
  if (path.includes('\\') || path.includes('//') || path.includes('..') || path.includes('@')) return fallback
  if (/[\u0000-\u0020]/.test(value)) return fallback
  return value
}

function toGrammar(pathname: string, search: string): string {
  if (pathname === LEGACY) return `${BASE}${search}`
  return `${BASE}${pathname.slice(LEGACY.length)}${search}`
}

async function readSubmittedCode(request: Request): Promise<string> {
  try {
    const form = await request.formData()
    const value = form.get('code')
    return typeof value === 'string' ? value.trim() : ''
  } catch {
    return ''
  }
}

export default async function middleware(request: Request): Promise<Response> {
  const url = new URL(request.url)
  const { pathname, search } = url

  if (pathname === '/') return redirect(`${BASE}/`, 302)

  const settings = getSettings()
  if (!settings) return gatePage('המשחק עדיין לא הוגדר. פנו למורה.', false, 503)

  const token = await expectedToken(settings.code, settings.secret)
  const cookie = readCookie(request, COOKIE_NAME)
  const authorized = cookie !== null && (await safeEqual(cookie, token))
  const unlock = isUnlockPath(pathname)

  if (unlock && request.method === 'POST') {
    const submitted = await readSubmittedCode(request)
    if (submitted && (await safeEqual(submitted, settings.code))) {
      return redirect(`${BASE}/`, 303, [accessCookie(token)])
    }
    await sleep(FAIL_DELAY_MS)
    return gatePage('הקוד לא נכון. בדקו אותו ונסו שוב.', true, 401)
  }

  if (isUnder(pathname, BASE)) {
    if (authorized) {
      if (unlock) return redirect(`${BASE}/`, 302)
      return next()
    }
    if (url.searchParams.get('migrated') === '1') return gatePage(null, true, 200)
    return redirect(`${LEGACY}/migrate?next=${encodeURIComponent(safeNext(`${pathname}${search}`))}`, 302)
  }

  if (isUnder(pathname, LEGACY)) {
    const migrate = pathname === `${LEGACY}/migrate` || pathname === `${LEGACY}/migrate/`
    if (migrate) {
      if (authorized) return redirect(safeNext(url.searchParams.get('next')), 302, [accessCookie(token)])
      return redirect(`${BASE}/?migrated=1`, 302)
    }
    if (authorized) return redirect(safeNext(toGrammar(pathname, search)), 302, [accessCookie(token)])
    return redirect(`${BASE}/?migrated=1`, 302)
  }

  return next()
}
