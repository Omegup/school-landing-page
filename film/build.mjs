import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { gzipSync } from 'node:zlib'
import { build, context, transform } from 'esbuild'

// Produce a single file that also runs from file://, with no module or image requests.
const out = resolve(process.env.OUT_DIR || 'dist')
const file = (path) => readFile(path, 'utf8')
const data = async (path, type) => `data:${type};base64,${await readFile(path, 'base64')}`
const art = {
  logo: await data('assets/logo.png', 'image/png'),
  workshop: await data('assets/workshop.webp', 'image/webp'),
}
const score = await transform(await file('assets/score.js'), { minify: true })
const cairo = 'node_modules/@fontsource-variable/cairo'
const license = (
  await Promise.all([file('node_modules/@fontsource/poppins/LICENSE'), file(cairo + '/LICENSE')])
).join('\n')
const fonts = await Promise.all(
  [400, 500, 600, 700, 800].map(async (weight) => {
    const src = await data(
      `node_modules/@fontsource/poppins/files/poppins-latin-${weight}-normal.woff2`,
      'font/woff2',
    )
    return `@font-face{font-family:Poppins;font-weight:${weight};src:url(${src}) format('woff2')}`
  }),
)
const arabic = await data(cairo + '/files/cairo-arabic-wght-normal.woff2', 'font/woff2')
fonts.push(`@font-face{font-family:Cairo;font-weight:200 1000;src:url(${arabic}) format('woff2')}`)
const icons = await file('assets/school-icons.svg')
const paper = await file('assets/invoices.html')
const options = {
  entryPoints: ['src/app.tsx'],
  outdir: out,
  write: false,
  target: 'es2020',
  bundle: true,
  minify: true,
  legalComments: 'inline',
  define: {
    INLINE_ART: JSON.stringify(art),
    SCORE: JSON.stringify(score.code),
    'process.env.NODE_ENV': '"production"',
  },
  plugins: [
    {
      name: 'standalone',
      setup(builder) {
        builder.onEnd(async ({ errors, outputFiles }) => {
          if (errors.length) return
          const script = outputFiles.find((f) => f.path.endsWith('.js')).text
          const css = outputFiles.find((f) => f.path.endsWith('.css')).text
          const sprite = icons.replace(
            /<symbol id="ff-(\w+)"[^>]*>.*?<\/symbol>/gs,
            (symbol, name) => (script.includes(`"${name}"`) ? symbol : ''),
          )
          const html = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>ForFellow</title>
<link rel="icon" href="${art.logo}">
<style>/*! ${license} */\n${fonts.join('')}${css}</style></head>
<body>${sprite}${paper}<div id="app"></div><script>${script.replace(/<\/script/gi, '<\\/script')}</script></body></html>`
          await mkdir(out, { recursive: true })
          await writeFile(resolve(out, 'index.html'), html)
          console.log(
            `${out}/index.html · ${Buffer.byteLength(html)} bytes · ${gzipSync(html).byteLength} gzip`,
          )
        })
      },
    },
  ],
}
if (process.argv.includes('--watch')) {
  const ctx = await context(options)
  await ctx.rebuild()
  await ctx.watch()
  const { port } = await ctx.serve({ host: '127.0.0.1', port: 5173, servedir: out })
  console.log(`http://localhost:${port}`)
} else await build(options)
