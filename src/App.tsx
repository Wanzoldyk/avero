import { useState } from 'react'
import {
  Activity, AudioLines, BookOpen, ChevronDown, CircleHelp, Clapperboard,
  FileVideo, FolderOpen, Gauge, Layers3, Menu, Mic2, Plus, Search,
  Settings2, Sparkles, WandSparkles, X, Play, Clock3, MonitorPlay
} from 'lucide-react'

type Scene = { id: number; title: string; duration: number; color: string }

const initialScenes: Scene[] = [
  { id: 1, title: 'Pembuka — Hook', duration: 4, color: '#8b5cf6' },
  { id: 2, title: 'Penjelasan utama', duration: 6, color: '#16b8a6' },
  { id: 3, title: 'Kesimpulan', duration: 5, color: '#f59e0b' }
]

const tools = [
  { icon: Sparkles, title: 'AI Director', detail: 'Atur alur produksi video' },
  { icon: Search, title: 'AI Research', detail: 'Riset dan pemeriksaan fakta' },
  { icon: BookOpen, title: 'Script Generator', detail: 'Susun naskah narasi' },
  { icon: Layers3, title: 'AI Storyboard', detail: 'Rancang urutan adegan' },
  { icon: WandSparkles, title: 'Graphic Generator', detail: 'Buat aset visual 2D' },
  { icon: Activity, title: 'Motion Engine', detail: 'Gerakan dan transisi objek' },
  { icon: AudioLines, title: 'Audio Studio', detail: 'Narasi, musik, efek suara' },
  { icon: FileVideo, title: 'Video Renderer', detail: 'Ekspor hasil video MP4' }
]

export default function App() {
  const [project, setProject] = useState('Video Edukasi Baru')
  const [topic, setTopic] = useState('')
  const [scenes, setScenes] = useState(initialScenes)
  const [activeScene, setActiveScene] = useState(1)
  const [notice, setNotice] = useState('Fondasi AVERO siap dikembangkan. Fitur AI dan rendering belum diaktifkan.')
  const [mobileMenu, setMobileMenu] = useState(false)

  const addScene = () => {
    const nextId = Math.max(0, ...scenes.map(s => s.id)) + 1
    const next = { id: nextId, title: `Adegan ${nextId}`, duration: 5, color: '#64748b' }
    setScenes([...scenes, next])
    setActiveScene(nextId)
    setNotice(`Adegan ${nextId} ditambahkan ke timeline.`)
  }

  const updateScene = (id: number, field: 'title' | 'duration', value: string) => {
    setScenes(scenes.map(scene => scene.id === id
      ? { ...scene, [field]: field === 'duration' ? Math.max(1, Number(value) || 1) : value }
      : scene))
  }

  const selected = scenes.find(s => s.id === activeScene) ?? scenes[0]
  const totalDuration = scenes.reduce((sum, scene) => sum + scene.duration, 0)

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="mobile-menu icon-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Buka menu">
          {mobileMenu ? <X size={19} /> : <Menu size={19} />}
        </button>
        <div className="brand-mark">A<span>V</span></div>
        <div className="brand-copy"><strong>AVERO</strong><small>AI MOTION STUDIO</small></div>
        <div className="top-divider" />
        <div className="workspace-label">Workspace <ChevronDown size={14} /></div>
        <div className="top-spacer" />
        <div className="save-status"><span /> Draft lokal</div>
        <button className="help-button"><CircleHelp size={17} /><span>Bantuan</span></button>
        <div className="avatar">A</div>
      </header>

      <div className="main-layout">
        <aside className={`sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>
          <div className="side-section-label">WORKSPACE</div>
          <button className="side-link active"><Gauge size={17} /> Dashboard</button>
          <button className="side-link" onClick={() => setNotice('Daftar proyek akan dihubungkan ke penyimpanan proyek.')}>
            <FolderOpen size={17} /> Proyek Saya
          </button>
          <div className="side-section-label tools-label">STUDIO TOOLS</div>
          {tools.map(({ icon: Icon, title }) => (
            <button className="side-link" key={title} onClick={() => setNotice(`${title}: modul ini masuk dalam rencana pengembangan AVERO.`)}>
              <Icon size={17} /> {title}
              {title === 'Video Renderer' && <span className="soon-dot" />}
            </button>
          ))}
          <div className="sidebar-bottom">
            <button className="side-link"><Settings2 size={17} /> Pengaturan</button>
            <div className="plan-card">
              <div className="plan-icon"><Sparkles size={16} /></div>
              <strong>AVERO Studio</strong>
              <p>Ruang kerja kreatif untuk video edukasi 2D.</p>
              <span>VERSI FONDASI 1.0</span>
            </div>
          </div>
        </aside>

        <main className="content">
          <div className="page-heading">
            <div>
              <div className="eyebrow">CREATIVE WORKSPACE <span>•</span> 2D MOTION GRAPHICS</div>
              <h1>Selamat datang di <em>AVERO.</em></h1>
              <p>Ubah ide menjadi video edukasi yang bergerak dan bercerita.</p>
            </div>
            <button className="primary-button" onClick={() => setNotice('Editor proyek sudah tersedia sebagai fondasi. Modul produksi AI akan ditambahkan bertahap.')}>
              <Plus size={17} /> Buat Proyek
            </button>
          </div>

          <section className="hero-panel">
            <div className="hero-content">
              <div className="hero-tag"><Sparkles size={13} /> YOUR AI CREATIVE PARTNER</div>
              <h2>Ceritakan idemu.<br /><span>AVERO bantu wujudkan.</span></h2>
              <p>Mulai dari riset, naskah, storyboard, hingga motion graphics 2D dalam satu ruang kerja.</p>
              <div className="prompt-box">
                <input value={topic} onChange={e => setTopic(e.target.value)} placeholder="Contoh: Bagaimana cara kerja mesin ATM?" />
                <button onClick={() => setNotice(topic.trim() ? `Ide tersimpan untuk konsep proyek: “${topic.trim()}”. Generator AI belum terhubung.` : 'Masukkan ide atau topik video terlebih dahulu.')}>
                  <WandSparkles size={16} /> Mulai
                </button>
              </div>
              <div className="hero-footnote"><span /> AI production pipeline <b>•</b> 2D only</div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="orbit orbit-one" /><div className="orbit orbit-two" />
              <div className="art-card card-back"><div className="art-lines" /><div className="art-circle" /></div>
              <div className="art-card card-front"><div className="play-symbol"><Play size={23} fill="currentColor" /></div><div className="art-wave" /><div className="art-caption">MOTION<br />IN EVERY IDEA</div></div>
              <div className="float-chip chip-top"><Activity size={14} /> 2D MOTION</div>
              <div className="float-chip chip-bottom"><AudioLines size={14} /> AUDIO + VISUAL</div>
            </div>
          </section>

          <div className="section-heading"><div><h3>Studio produksi</h3><p>Semua alat kreatif dalam satu alur kerja.</p></div><span className="section-count">08 MODUL DIRANCANG</span></div>
          <section className="tool-grid">
            {tools.map(({ icon: Icon, title, detail }, index) => (
              <button className="tool-card" key={title} onClick={() => setNotice(`${title}: ${detail}. Modul ini belum terhubung ke layanan AI.`)}>
                <div className={`tool-icon tone-${index}`}><Icon size={19} /></div>
                <div className="tool-text"><strong>{title}</strong><span>{detail}</span></div>
                <span className="tool-arrow">↗</span>
              </button>
            ))}
          </section>

          <section className="editor-section">
            <div className="section-heading editor-heading">
              <div><h3>Editor proyek</h3><p>Contoh fondasi scene dan timeline yang dapat diedit.</p></div>
              <span className="editable-label">● EDITABLE DEMO</span>
            </div>
            <div className="editor-card">
              <div className="editor-toolbar">
                <div className="project-name"><Clapperboard size={16} /><input value={project} onChange={e => setProject(e.target.value)} aria-label="Nama proyek" /></div>
                <div className="editor-actions"><span><Clock3 size={14} /> {totalDuration} detik</span><button onClick={addScene}><Plus size={15} /> Tambah adegan</button></div>
              </div>
              <div className="editor-workspace">
                <div className="preview-area">
                  <div className="preview-frame">
                    <div className="preview-grid" />
                    <div className="preview-orb" />
                    <div className="preview-copy"><small>AVERO • SCENE {selected?.id ?? 1}</small><strong>{selected?.title ?? 'Adegan'}</strong><span>2D MOTION GRAPHICS</span></div>
                    <div className="preview-play"><Play size={18} fill="currentColor" /></div>
                  </div>
                  <div className="preview-footer"><span><MonitorPlay size={14} /> CANVAS PREVIEW</span><span>16:9 • 1920 × 1080</span></div>
                </div>
                <div className="scene-properties">
                  <div className="properties-title">PROPERTI ADEGAN</div>
                  {selected ? <>
                    <label>Nama adegan</label>
                    <input value={selected.title} onChange={e => updateScene(selected.id, 'title', e.target.value)} />
                    <label>Durasi (detik)</label>
                    <input type="number" min="1" value={selected.duration} onChange={e => updateScene(selected.id, 'duration', e.target.value)} />
                    <div className="property-hint">Perubahan tersimpan sementara di tampilan ini.</div>
                  </> : <p className="property-hint">Tambahkan adegan untuk mulai mengedit.</p>}
                </div>
              </div>
              <div className="timeline">
                <div className="timeline-head"><strong><Layers3 size={14} /> TIMELINE</strong><span>{scenes.length} ADEGAN</span></div>
                <div className="timeline-track">
                  {scenes.map(scene => (
                    <button key={scene.id} className={`timeline-scene ${activeScene === scene.id ? 'selected' : ''}`}
                      style={{ borderTopColor: scene.color, flexGrow: scene.duration, flexBasis: 0 }}
                      onClick={() => setActiveScene(scene.id)}>
                      <span>{scene.title}</span><small>{scene.duration}s</small>
                    </button>
                  ))}
                  <button className="timeline-add" onClick={addScene}><Plus size={16} /></button>
                </div>
              </div>
            </div>
          </section>
          <div className="notice"><span>i</span>{notice}</div>
          <footer>AVERO — AI Motion Studio <span>•</span> Fondasi awal aplikasi. AI, cloud save, audio, dan ekspor MP4 belum aktif.</footer>
        </main>
      </div>
    </div>
  )
}
