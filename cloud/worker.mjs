import { preview } from './preview.mjs'

const home = 'https://gorilla.slimelang.org'
// Public, self-contained links. No names, stored scores or changes to a recipient's bests.
const route = /^\/r\/([SABCD])-(\d{1,3})-(\d{1,6})-(\d{1,6})-(\d{1,5})-(\d{1,5})(\.png)?$/

export default {
  fetch(request) {
    const match = route.exec(new URL(request.url).pathname)
    if (!match || Number(match[2]) > 100) return new Response('Not found', {status: 404})
    if (!['GET', 'HEAD'].includes(request.method)) return new Response(null, {status: 405, headers: {Allow: 'GET, HEAD'}})
    const [, grade, out, seconds, combo, hit, tenths, image] = match
    const time = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0')
    const metres = (tenths / 10).toFixed(1)
    const url = home + '/r/' + [grade, out, seconds, combo, hit, tenths].join('-')
    const body = request.method === 'HEAD' ? null : image
      ? preview([grade, out, time, combo, hit, metres + 'M'])
      : resultPage({ url, grade, out, time, combo, hit, metres })
    return new Response(body, {headers: {
      'Content-Type': image ? 'image/png' : 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
      'X-Robots-Tag': 'noindex'
    }})
  }
}

function resultPage({ url, grade, out, time, combo, hit, metres }) {
  const title = `${out}/100 knocked out in ${time} · Grade ${grade} | Gorilla v 100 Humans`
  const description = `Best combo ${combo} · Biggest hit ${hit} · Longest throw ${metres} m. Can you beat this run?`
  const imageAlt = `Gorilla v 100 Humans. Grade ${grade}, ${out} knockouts in ${time}. Best combo ${combo}, biggest hit ${hit}, longest throw ${metres} m.`
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0a0d0a">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="icon" type="image/png" href="/icon.png">
<link rel="apple-touch-icon" href="/icon.png">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${url}.png">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${imageAlt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${url}.png">
<meta name="twitter:image:alt" content="${imageAlt}">
<link rel="preload" href="/silverback.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:Silverback;src:url(/silverback.woff2) format("woff2");font-display:swap}
*{box-sizing:border-box}
body{margin:0;color:#f6eedf;background:#0a0d0a;text-align:center;font:600 16px system-ui,sans-serif}
main{padding-bottom:32px}
h1{margin:0 auto 14px;max-width:min(1200px,110svh);mask-image:linear-gradient(90deg,transparent,black 12% 88%,transparent)}
h1 img{display:block;width:100%;height:clamp(185px,min(76vw,44svh),478px);object-fit:cover;mask-image:linear-gradient(black 81%,transparent)}
h2{margin:0;font:clamp(36px,5vw,58px)/1.14 Silverback,Impact,sans-serif;text-transform:uppercase}
dl{display:grid;grid-template-columns:repeat(6,1fr);gap:22px 12px;width:min(1080px,94%);margin:clamp(24px,4svh,40px) auto}
dl div{display:flex;flex-direction:column-reverse;gap:6px}
dt{font-size:12px;text-transform:uppercase;letter-spacing:.09em;color:#cecabe}
dd{margin:0;font:clamp(30px,3.5vw,44px)/1.12 Silverback,Impact,sans-serif;overflow-wrap:anywhere}
dl div:first-child dd{color:#ffad2e}
a{display:inline-flex;align-items:center;justify-content:center;gap:14px;color:#101510;background:#ffad2e;min-height:54px;border-radius:3px;padding:12px 24px;text-decoration:none;font:24px/1.2 Silverback,Impact,sans-serif;letter-spacing:.03em;text-transform:uppercase}
a:after{content:"";border:8px solid transparent;border-left:12px solid;border-right:0}
a:hover{background:#ffc261}a:focus-visible{outline:3px solid #f6eedf;outline-offset:5px}
@media(max-width:800px),(max-height:500px){dl{grid-template-columns:repeat(3,1fr);width:min(100% - 24px,510px);gap:22px 4px}dd{font-size:clamp(24px,8vw,38px)}dt{font-size:clamp(10px,2.8vw,12px);letter-spacing:.04em}a{width:min(100% - 40px,320px);font-size:clamp(20px,5.7vw,24px)}}
@media(max-width:600px){h1{mask-image:none}dl{margin:clamp(26px,5svh,50px) auto;row-gap:clamp(22px,4svh,36px)}}
@media(max-height:500px) and (min-width:540px){
  main{min-height:100svh;display:grid;grid-template-columns:41% 59%;align-content:center;align-items:center;padding:10px 10px 10px 0}
  h1{grid-row:1/4;mask-image:linear-gradient(90deg,black 88%,transparent);margin:0}
  h1 img{height:auto;aspect-ratio:1.4;mask-image:linear-gradient(transparent,black 5% 81%,transparent)}
  h2{font-size:clamp(26px,8svh,40px)}
  dl{width:100%;margin:14px auto;row-gap:14px}dt{font-size:clamp(10px,1.45vw,12px)}dd{font-size:clamp(23px,4vw,36px)}
  a{margin:auto;min-height:46px;padding:8px 12px;font-size:20px}
}
</style>
<main>
  <h1><img src="/header.jpg" alt="Gorilla v 100 Humans" width="1200" height="478"></h1>
  <h2>${'SAB'.includes(grade) ? 'Gorilla wins' : 'Humans win'}</h2>
  <dl>
    <div><dt>Grade</dt><dd>${grade}</dd></div>
    <div><dt>Knocked out</dt><dd>${out}/100</dd></div>
    <div><dt>Time</dt><dd>${time}</dd></div>
    <div><dt>Best combo</dt><dd>${combo}</dd></div>
    <div><dt>Biggest hit</dt><dd>${hit}</dd></div>
    <div><dt>Longest throw</dt><dd>${metres} <small>M</small></dd></div>
  </dl>
  <a href="/">Take the challenge</a>
</main>
</html>`
}
