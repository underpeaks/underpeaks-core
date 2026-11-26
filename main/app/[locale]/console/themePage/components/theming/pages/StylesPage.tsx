// File: app/[locale]/console/themePage/components/theming/pages/StylesPage.tsx

'use client'

import type { CSSProperties } from 'react'
import { FiLock } from 'react-icons/fi'
import { useTheme } from '../../../ThemeContext'
import { isCoreStyle, CORE_STYLE_IDS } from '@/app/lib/styles'
import { isStyleId } from '@/app/lib/codegen/styles'

// One design language for the whole app, stored as theme.flags.designStyle.
// No change to ThemeData, DEFAULT_THEME or /api/themes is needed.
//
// Core includes 5 of the styles (CORE_STYLE_IDS in app/lib/styles.ts).
// The rest are greyed out here. This is only the display: the generate route
// in Studio replaces a hosted-only style with the default, so editing this page
// does not unlock anything.
const DEFAULT_STYLE = 'material'

// Is this style included in Core?
const included = (id: string): boolean => isStyleId(id) && isCoreStyle(id)

// Core has no dark mode, so the page uses one fixed light palette.
const C = {
  bg:        '#f9fafb',
  surface:   '#ffffff',
  surface2:  '#f3f4f6',
  border:    '#e5e7eb',
  border2:   '#e5e7eb',
  text:      '#111827',
  textFaint: '#6b7280',
  red:       '#b91c1c',
  redBg:     '#fef2f2',
  solid:     '#111827',
}

const STYLES = [
  { id: 'material', css: 'material', label: 'Material', desc: 'Elevation, pill buttons, filled fields' },
  { id: 'cupertino', css: 'cupertino', label: 'Cupertino (iOS)', desc: 'Translucent bar, soft rounded groups' },
  { id: 'fluent', css: 'fluent', label: 'Fluent', desc: 'Microsoft. Subtle depth, blue accent underline' },
  { id: 'carbon', css: 'carbon', label: 'Carbon', desc: 'IBM. Dense, square, enterprise' },
  { id: 'ant-design', css: 'ant', label: 'Ant Design', desc: 'Clean admin look' },
  { id: 'glassmorphism', css: 'glass', label: 'Glassmorphism', desc: 'Frosted panels over a gradient' },
  { id: 'neumorphism', css: 'neu', label: 'Neumorphism', desc: 'Soft extruded surfaces' },
  { id: 'claymorphism', css: 'clay', label: 'Claymorphism', desc: 'Puffy, rounded 3D shapes' },
  { id: 'skeuomorphism', css: 'skeu', label: 'Skeuomorphism', desc: 'Realistic textures and gloss' },
  { id: 'aurora', css: 'aurora', label: 'Aurora / gradient', desc: 'Mesh gradients on dark' },
  { id: 'bento', css: 'bento', label: 'Bento', desc: 'Modular rounded tiles' },
  { id: 'flat', css: 'flat', label: 'Flat', desc: 'No shadows, simple colours' },
  { id: 'brutalism', css: 'brut', label: 'Brutalism', desc: 'Raw, square, monospaced' },
  { id: 'neubrutalism', css: 'nb', label: 'Neubrutalism', desc: 'Thick outlines, hard shadows, bright fills' },
  { id: 'retro-y2k', css: 'y2k', label: 'Retro / Y2K', desc: 'Classic desktop bevels' },
  { id: 'pixel', css: 'pixel', label: 'Pixel / 8-bit', desc: 'Blocky game look' },
  { id: 'cyberpunk-neon', css: 'neon', label: 'Cyberpunk neon', desc: 'Dark base with glowing edges' },
  { id: 'dark-oled', css: 'oled', label: 'Dark OLED', desc: 'True black, one accent' },
  { id: 'minimalist', css: 'mini', label: 'Minimalist', desc: 'Whitespace and thin lines' },
  { id: 'swiss', css: 'swiss', label: 'Swiss', desc: 'Strict grid, bold type, red accent' },
  { id: 'editorial', css: 'edit', label: 'Editorial', desc: 'Serif, text-first, magazine feel' },
  { id: 'monochrome', css: 'mono', label: 'Monochrome', desc: 'One colour in many tones' },
  { id: 'paper', css: 'paper', label: 'Paper (Notion-style)', desc: 'Soft off-white, light borders' },
]

// Sample-screen styling. Everything is scoped under .usx so it cannot leak
// into the rest of the console.
const STYLE_CSS = `.usx .scr{border-radius:10px;overflow:hidden;font-size:12px;pointer-events:none;color:#111}
.usx .hdr{padding:10px 14px;font-weight:600;display:flex;justify-content:space-between}
.usx .body{padding:12px;display:flex;flex-direction:column;gap:9px}
.usx .card{padding:12px}.usx .card b{display:block;font-size:12px}.usx .card small{display:block;font-size:11px;margin-top:2px;opacity:.7}
.usx .inp{padding:8px 10px;font-size:12px;border:0;outline:0;width:100%;font-family:inherit;color:inherit}
.usx .inp::placeholder{color:currentColor;opacity:.55}
.usx .row{display:flex;gap:8px}
.usx .btn,.usx .gh{padding:7px 16px;font-size:12px;font-weight:500;border:0;font-family:inherit;cursor:default}
/* Material */
.usx .s-material{background:#F7F2FA}.usx .s-material .hdr{background:#6750A4;color:#fff;box-shadow:0 3px 8px rgba(0,0,0,.25)}
.usx .s-material .card{background:#fff;border-radius:12px;box-shadow:0 2px 6px rgba(0,0,0,.18)}
.usx .s-material .inp{background:#E7E0EC;border-radius:6px 6px 0 0;border-bottom:2px solid #6750A4}
.usx .s-material .btn{background:#6750A4;color:#fff;border-radius:999px;box-shadow:0 2px 4px rgba(0,0,0,.25)}.usx .s-material .gh{background:0;color:#6750A4;border-radius:999px}
/* Cupertino */
.usx .s-cupertino{background:#F2F2F7}.usx .s-cupertino .hdr{background:rgba(249,249,249,.9);border-bottom:1px solid #d1d1d6;justify-content:center}
.usx .s-cupertino .card{background:#fff;border-radius:12px}.usx .s-cupertino .inp{background:#E5E5EA;border-radius:10px}
.usx .s-cupertino .btn{background:#0A84FF;color:#fff;border-radius:10px}.usx .s-cupertino .gh{background:0;color:#0A84FF}
/* Fluent */
.usx .s-fluent{background:#f3f3f3}.usx .s-fluent .hdr{background:rgba(255,255,255,.7);backdrop-filter:blur(10px);border-bottom:1px solid #e0e0e0;color:#222}
.usx .s-fluent .card{background:#fff;border:1px solid #e5e5e5;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.08)}
.usx .s-fluent .inp{background:#fff;border:1px solid #c8c8c8;border-bottom:2px solid #0f6cbd;border-radius:4px}
.usx .s-fluent .btn{background:#0f6cbd;color:#fff;border-radius:4px}.usx .s-fluent .gh{background:#fff;border:1px solid #c8c8c8;border-radius:4px}
/* Carbon */
.usx .s-carbon{background:#f4f4f4}.usx .s-carbon .hdr{background:#161616;color:#fff;font-weight:400}
.usx .s-carbon .card{background:#fff;border-radius:0;border-top:3px solid #0f62fe}
.usx .s-carbon .inp{background:#f4f4f4;border-bottom:1px solid #8d8d8d;border-radius:0}
.usx .s-carbon .btn{background:#0f62fe;color:#fff;border-radius:0;padding:10px 20px}.usx .s-carbon .gh{background:0;color:#0f62fe;border:1px solid #0f62fe;border-radius:0;padding:10px 20px}
/* Ant */
.usx .s-ant{background:#f5f5f5}.usx .s-ant .hdr{background:#001529;color:#fff}
.usx .s-ant .card{background:#fff;border:1px solid #f0f0f0;border-radius:8px;box-shadow:0 1px 2px rgba(0,0,0,.05)}
.usx .s-ant .inp{background:#fff;border:1px solid #d9d9d9;border-radius:6px}
.usx .s-ant .btn{background:#1677ff;color:#fff;border-radius:6px}.usx .s-ant .gh{background:#fff;border:1px solid #d9d9d9;border-radius:6px}
/* Glass */
.usx .s-glass{background:linear-gradient(135deg,#6366F1,#EC4899 55%,#F59E0B);color:#fff}
.usx .s-glass .hdr{background:rgba(255,255,255,.18);backdrop-filter:blur(14px);border-bottom:1px solid rgba(255,255,255,.3)}
.usx .s-glass .card{background:rgba(255,255,255,.18);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.35);border-radius:16px;box-shadow:0 8px 24px rgba(0,0,0,.12)}
.usx .s-glass .inp{background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.35);border-radius:12px;color:#fff}.usx .s-glass .inp::placeholder{color:#fff}
.usx .s-glass .btn{background:rgba(255,255,255,.28);border:1.5px solid rgba(255,255,255,.45);color:#fff;border-radius:12px}.usx .s-glass .gh{background:0;color:#fff}
/* Neumorphic */
.usx .s-neu{background:#E0E5EC;color:#333}.usx .s-neu .hdr{box-shadow:0 4px 8px rgba(163,177,198,.6)}
.usx .s-neu .card{background:#E0E5EC;border-radius:16px;box-shadow:6px 6px 12px rgba(163,177,198,.6),-6px -6px 12px rgba(255,255,255,.8)}
.usx .s-neu .inp{background:#E0E5EC;border-radius:12px;box-shadow:inset 3px 3px 6px rgba(163,177,198,.6),inset -3px -3px 6px rgba(255,255,255,.8)}
.usx .s-neu .btn{background:#E0E5EC;border-radius:12px;box-shadow:5px 5px 10px rgba(163,177,198,.6),-5px -5px 10px rgba(255,255,255,.8);color:#333}
.usx .s-neu .gh{background:#E0E5EC;border-radius:12px;color:#777;box-shadow:inset 3px 3px 6px rgba(163,177,198,.6),inset -3px -3px 6px rgba(255,255,255,.8)}
/* Claymorphism */
.usx .s-clay{background:#FFE9F3;color:#4a2a45}.usx .s-clay .hdr{background:#FF9ECF;color:#fff;border-radius:0 0 22px 22px}
.usx .s-clay .card{background:#fff;border-radius:22px;box-shadow:8px 8px 16px rgba(220,150,190,.4),inset -4px -4px 8px rgba(220,150,190,.25),inset 4px 4px 8px #fff}
.usx .s-clay .inp{background:#fff;border-radius:18px;box-shadow:inset 3px 3px 6px rgba(220,150,190,.35)}
.usx .s-clay .btn{background:#8E7CFF;color:#fff;border-radius:18px;box-shadow:5px 5px 10px rgba(110,90,220,.4),inset -3px -3px 6px rgba(70,50,170,.35),inset 3px 3px 6px rgba(255,255,255,.4)}
.usx .s-clay .gh{background:#fff;color:#8E7CFF;border-radius:18px;box-shadow:4px 4px 8px rgba(220,150,190,.4)}
/* Skeuomorphic */
.usx .s-skeu{background:#c9b48f ;background-image:repeating-linear-gradient(90deg,#c9b48f 0 6px,#c2ac85 6px 7px);color:#3b2a14}
.usx .s-skeu .hdr{background:linear-gradient(#6b6b6b,#3d3d3d);color:#eee;text-shadow:0 -1px 0 #000;border-bottom:1px solid #000}
.usx .s-skeu .card{background:linear-gradient(#fffdf5,#efe6cf);border:1px solid #9c8a64;border-radius:6px;box-shadow:0 2px 4px rgba(0,0,0,.35),inset 0 1px 0 #fff}
.usx .s-skeu .inp{background:#fffef8;border:1px solid #8c7a55;border-radius:4px;box-shadow:inset 0 2px 4px rgba(0,0,0,.25)}
.usx .s-skeu .btn{background:linear-gradient(#7ec8ff,#2f86d6);color:#fff;border:1px solid #1d5f9e;border-radius:6px;text-shadow:0 -1px 0 rgba(0,0,0,.4);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 1px 2px rgba(0,0,0,.4)}
.usx .s-skeu .gh{background:linear-gradient(#fafafa,#d6d6d6);border:1px solid #888;border-radius:6px;color:#333}
/* Aurora */
.usx .s-aurora{background:radial-gradient(at 20% 10%,#7c3aed 0,transparent 50%),radial-gradient(at 80% 20%,#06b6d4 0,transparent 50%),radial-gradient(at 50% 90%,#f472b6 0,transparent 50%),#0f172a;color:#fff}
.usx .s-aurora .hdr{background:rgba(15,23,42,.35);backdrop-filter:blur(8px)}
.usx .s-aurora .card{background:rgba(15,23,42,.45);border:1px solid rgba(255,255,255,.18);border-radius:14px;backdrop-filter:blur(8px)}
.usx .s-aurora .inp{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:10px;color:#fff}
.usx .s-aurora .btn{background:linear-gradient(90deg,#7c3aed,#06b6d4);color:#fff;border-radius:10px}.usx .s-aurora .gh{background:0;color:#fff;border:1px solid rgba(255,255,255,.4);border-radius:10px}
/* Bento */
.usx .s-bento{background:#f1f1ef}.usx .s-bento .hdr{background:#f1f1ef;color:#111;font-weight:700}
.usx .s-bento .card{background:#fff;border-radius:20px;border:1px solid #e4e4df}
.usx .s-bento .body{display:grid;grid-template-columns:1fr 1fr}.usx .s-bento .card.w{grid-column:span 2}.usx .s-bento .inp.w,.usx .s-bento .row{grid-column:span 2}
.usx .s-bento .inp{background:#fff;border-radius:16px;border:1px solid #e4e4df}.usx .s-bento .btn{background:#111;color:#fff;border-radius:16px}.usx .s-bento .gh{background:#fff;border:1px solid #e4e4df;border-radius:16px}
/* Flat */
.usx .s-flat{background:#fff}.usx .s-flat .hdr{background:#2c3e50;color:#fff}.usx .s-flat .card{background:#ecf0f1;border-radius:4px}
.usx .s-flat .inp{background:0;border-bottom:2px solid #bdc3c7}.usx .s-flat .btn{background:#3498db;color:#fff;border-radius:4px}.usx .s-flat .gh{background:0;color:#2c3e50}
/* Brutalist */
.usx .s-brut{background:#fff;font-family:ui-monospace,Menlo,monospace;color:#000}
.usx .s-brut .hdr{background:#ddd;border-bottom:2px solid #000;text-transform:uppercase}
.usx .s-brut .card{background:#fff;border:2px solid #000;border-radius:0}.usx .s-brut .inp{background:#fff;border:2px solid #000;border-radius:0;font-family:inherit}
.usx .s-brut .btn{background:#000;color:#fff;border-radius:0;font-family:inherit}.usx .s-brut .gh{background:0;color:#000;border:2px solid #000;border-radius:0;font-family:inherit}
/* Neubrutalism */
.usx .s-nb{background:#FFFBEB;color:#000}.usx .s-nb .hdr{background:#FFE14D;border-bottom:3px solid #000;text-transform:uppercase;font-weight:800}
.usx .s-nb .card{background:#fff;border:3px solid #000;border-radius:0;box-shadow:5px 5px 0 #000}
.usx .s-nb .inp{background:#fff;border:3px solid #000;border-radius:0}
.usx .s-nb .btn{background:#FF6B6B;color:#000;border:3px solid #000;box-shadow:3px 3px 0 #000;font-weight:800;text-transform:uppercase;border-radius:0}
.usx .s-nb .gh{background:#fff;color:#000;border:3px solid #000;font-weight:800;text-transform:uppercase;border-radius:0}
/* Retro / Y2K */
.usx .s-y2k{background:#c0c0c0;font-family:"Comic Sans MS",system-ui,sans-serif;color:#000}
.usx .s-y2k .hdr{background:linear-gradient(90deg,#000080,#1084d0);color:#fff}
.usx .s-y2k .card{background:#c0c0c0;border:2px solid;border-color:#fff #404040 #404040 #fff}
.usx .s-y2k .inp{background:#fff;border:2px solid;border-color:#404040 #fff #fff #404040;border-radius:0}
.usx .s-y2k .btn,.usx .s-y2k .gh{background:#c0c0c0;color:#000;border:2px solid;border-color:#fff #404040 #404040 #fff;border-radius:0;font-family:inherit}
/* Pixel */
.usx .s-pixel{background:#202040;color:#fff;font-family:"Courier New",monospace}
.usx .s-pixel .hdr{background:#5b3fd1;border-bottom:4px solid #000;text-transform:uppercase}
.usx .s-pixel .card{background:#2f2f5f;border:4px solid #fff;border-radius:0;box-shadow:4px 4px 0 #000}
.usx .s-pixel .inp{background:#000;border:4px solid #fff;border-radius:0;color:#7CFC00;font-family:inherit}
.usx .s-pixel .btn{background:#7CFC00;color:#000;border:4px solid #000;border-radius:0;font-family:inherit;font-weight:700;text-transform:uppercase}
.usx .s-pixel .gh{background:0;color:#fff;border:4px solid #fff;border-radius:0;font-family:inherit;text-transform:uppercase}
/* Cyberpunk neon */
.usx .s-neon{background:#0a0014;color:#e8e8ff}.usx .s-neon .hdr{background:#12002b;border-bottom:1px solid #ff2bd6;color:#ff2bd6;text-shadow:0 0 8px #ff2bd6;text-transform:uppercase}
.usx .s-neon .card{background:#12002b;border:1px solid #00f0ff;border-radius:2px;box-shadow:0 0 12px rgba(0,240,255,.5)}
.usx .s-neon .inp{background:#000;border:1px solid #ff2bd6;border-radius:2px;color:#00f0ff;box-shadow:0 0 8px rgba(255,43,214,.4)}
.usx .s-neon .btn{background:#ff2bd6;color:#000;border-radius:2px;font-weight:700;box-shadow:0 0 14px #ff2bd6;text-transform:uppercase}
.usx .s-neon .gh{background:0;color:#00f0ff;border:1px solid #00f0ff;border-radius:2px;box-shadow:0 0 8px rgba(0,240,255,.5)}
/* Dark OLED */
.usx .s-oled{background:#000;color:#f2f2f2}.usx .s-oled .hdr{background:#000;border-bottom:1px solid #1c1c1c}
.usx .s-oled .card{background:#0d0d0d;border:1px solid #1f1f1f;border-radius:14px}.usx .s-oled .inp{background:#0d0d0d;border:1px solid #262626;border-radius:10px;color:#fff}
.usx .s-oled .btn{background:#34d399;color:#000;border-radius:10px;font-weight:600}.usx .s-oled .gh{background:0;color:#34d399}
/* Minimalist */
.usx .s-mini{background:#fff;color:#222}.usx .s-mini .hdr{background:#fff;border-bottom:1px solid #eee;font-weight:500}
.usx .s-mini .card{background:#fff;border:0;border-bottom:1px solid #eee;padding:10px 0}.usx .s-mini .inp{background:0;border-bottom:1px solid #ccc;padding-left:0}
.usx .s-mini .btn{background:#222;color:#fff;border-radius:2px}.usx .s-mini .gh{background:0;color:#222;text-decoration:underline}
/* Swiss */
.usx .s-swiss{background:#fff;color:#000;font-family:Helvetica,Arial,sans-serif}.usx .s-swiss .hdr{background:#e30613;color:#fff;font-size:15px;font-weight:700;letter-spacing:-.5px}
.usx .s-swiss .card{border-left:6px solid #e30613;background:#f4f4f4}.usx .s-swiss .card b{font-size:15px;letter-spacing:-.5px}
.usx .s-swiss .inp{border:1px solid #000;border-radius:0;background:#fff}.usx .s-swiss .btn{background:#000;color:#fff;border-radius:0}.usx .s-swiss .gh{background:0;color:#000;border:1px solid #000;border-radius:0}
/* Editorial */
.usx .s-edit{background:#fdfbf7;color:#1a1a1a;font-family:Georgia,serif}.usx .s-edit .hdr{background:#fdfbf7;border-bottom:3px double #1a1a1a;justify-content:center;font-size:15px;font-style:italic}
.usx .s-edit .card{background:0;border-top:1px solid #1a1a1a;padding:10px 0}.usx .s-edit .card b{font-size:15px}
.usx .s-edit .inp{background:0;border-bottom:1px solid #1a1a1a;font-family:inherit;font-style:italic}.usx .s-edit .btn{background:#1a1a1a;color:#fdfbf7;font-family:inherit;border-radius:0}.usx .s-edit .gh{background:0;font-family:inherit;font-style:italic}
/* Monochrome */
.usx .s-mono{background:#e8eef7;color:#0b2a55}.usx .s-mono .hdr{background:#0b2a55;color:#e8eef7}
.usx .s-mono .card{background:#cfdcef;border-radius:10px}.usx .s-mono .inp{background:#dbe6f5;border:1px solid #9bb4d9;border-radius:8px;color:#0b2a55}
.usx .s-mono .btn{background:#1d4e9e;color:#e8eef7;border-radius:8px}.usx .s-mono .gh{background:0;color:#1d4e9e;border:1px solid #1d4e9e;border-radius:8px}
/* Paper / Notion */
.usx .s-paper{background:#fbfbfa;color:#37352f}.usx .s-paper .hdr{background:#fbfbfa;border-bottom:1px solid #ebebea;font-weight:500}
.usx .s-paper .card{background:#fff;border:1px solid #e9e9e7;border-radius:4px}.usx .s-paper .inp{background:#f7f6f3;border:1px solid #e9e9e7;border-radius:4px}
.usx .s-paper .btn{background:#2383e2;color:#fff;border-radius:4px}.usx .s-paper .gh{background:0;color:#37352f;border:1px solid #e0e0de;border-radius:4px}
`

function SampleScreen({ css }: { css: string }) {
  return (
    <div className={`scr s-${css}`}>
      <div className="hdr"><span>My App</span><span>≡</span></div>
      <div className="body">
        <div className={`card${css === 'bento' ? ' w' : ''}`}>
          <b>Welcome back</b>
          <small>Your content cards look like this.</small>
        </div>
        <input className={`inp${css === 'bento' ? ' w' : ''}`} placeholder="Search…" readOnly />
        <div className="row">
          <button type="button" className="btn">Save</button>
          <button type="button" className="gh">Cancel</button>
        </div>
      </div>
    </div>
  )
}

export default function StylesPage() {
  const { theme, setFlags, saveTheme, saving, saved, error } = useTheme()

  const raw     = theme.flags['designStyle']
  // A saved style that Core does not include shows as the default.
  const current = typeof raw === 'string' && STYLES.some((s) => s.id === raw) && included(raw) ? raw : DEFAULT_STYLE
  const active  = STYLES.find((s) => s.id === current) ?? STYLES[0]
  const pick    = (id: string) => { if (included(id)) setFlags({ ...theme.flags, designStyle: id }) }

  // Styles Core includes first, then the locked ones (order otherwise kept).
  const ordered = [...STYLES].sort((a, b) => Number(!included(a.id)) - Number(!included(b.id)))

  const panel: CSSProperties       = { background: C.surface, border: `1px solid ${C.border}` }
  const panelHeader: CSSProperties = { background: C.surface2, borderBottom: `1px solid ${C.border2}` }

  return (
    <div className="usx flex flex-col gap-6">
      <style>{STYLE_CSS}</style>

      <div>
        <h2 className="text-base font-bold" style={{ color: C.text }}>Design style</h2>
        <p className="text-xs mt-1" style={{ color: C.textFaint }}>
          Choose the overall look of your app. Your colours, fonts and spacing still apply on top of the style.
        </p>
      </div>

      {/* Selected style, larger */}
      <div className="rounded-xl overflow-hidden" style={panel}>
        <div className="px-5 py-3" style={panelHeader}>
          <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: C.textFaint }}>
            Selected · {active.label}
          </p>
          <p className="text-[11px] mt-0.5" style={{ color: C.textFaint }}>{active.desc}</p>
        </div>
        <div className="p-5" style={{ background: C.bg }}>
          <div className="mx-auto max-w-sm">
            <SampleScreen css={active.css} />
          </div>
        </div>
      </div>

      {/* All styles */}
      <div className="rounded-xl overflow-hidden" style={panel}>
        <div className="px-5 py-3" style={panelHeader}>
          <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: C.textFaint }}>
            All styles ({STYLES.length}) · {CORE_STYLE_IDS.length} included in Core
          </p>
          <p className="text-[11px] mt-0.5" style={{ color: C.textFaint }}>
            Click one to select it. Styles with a lock are part of the hosted plan.
          </p>
        </div>
        <div className="px-5 py-4 grid grid-cols-2 gap-4">
          {ordered.map((s) => {
            const isActive = current === s.id
            const locked   = !included(s.id)
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => pick(s.id)}
                disabled={locked}
                aria-disabled={locked}
                title={locked ? 'Hosted plan' : undefined}
                className={`relative text-left rounded-lg p-3 transition flex flex-col gap-3 ${locked ? 'opacity-60 cursor-not-allowed' : ''}`}
                style={{
                  background: C.bg,
                  border: isActive ? `2px solid ${C.solid}` : `2px solid ${C.border}`,
                }}
              >
                {locked && (
                  <span className="absolute top-2 right-2 z-10 inline-flex items-center gap-1 px-1.5 py-0.5 bg-white border border-gray-200 text-gray-500 text-[9px] font-bold rounded uppercase">
                    <FiLock size={8} /> Hosted plan
                  </span>
                )}
                <SampleScreen css={s.css} />
                <div>
                  <p className="text-xs font-semibold" style={{ color: C.text }}>
                    {s.label}{isActive ? '  ✓' : ''}
                  </p>
                  <p className="text-[11px] mt-0.5" style={{ color: C.textFaint }}>{s.desc}</p>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {error && (
        <div className="px-4 py-3 rounded-lg text-sm"
             style={{ background: C.redBg, border: `1px solid ${C.red}`, color: C.red }}>
          {error}
        </div>
      )}

      <button
        onClick={saveTheme}
        disabled={saving}
        className="self-start px-6 py-2.5 text-sm font-medium rounded-md disabled:opacity-40 transition"
        style={{ background: C.solid, color: '#ffffff' }}
      >
        {saved ? 'Saved' : saving ? 'Saving…' : 'Save style'}
      </button>
    </div>
  )
}