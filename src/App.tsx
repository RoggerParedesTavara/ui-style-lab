import { useMemo, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react'
import { componentNotes, kits, type KitId } from './kits'
import { kitComponents } from './kits/registry'
import { sources, sourcesByComponent, sourcesByKit } from './education'

type IconName = 'grid' | 'layers' | 'book' | 'search' | 'bell' | 'arrow-up' | 'arrow-down' | 'plus' | 'chevron' | 'wallet' | 'coffee' | 'cart' | 'music' | 'check' | 'close' | 'sparkle' | 'arrow-right' | 'menu'

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true as const }
  const paths: Record<IconName, ReactNode> = {
    grid: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z"/><path d="M4 5v16M8 7h8M8 11h7"/></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></>,
    bell: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/></>,
    'arrow-up': <><path d="M7 17 17 7M7 7h10v10"/></>,
    'arrow-down': <><path d="M7 7 17 17M7 17h10V7"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    wallet: <><rect x="3" y="5" width="18" height="15" rx="3"/><path d="M3 9h18M16 14h2"/><path d="M6 5V3h12v2"/></>,
    coffee: <><path d="M4 9h13v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V9Z"/><path d="M17 11h1a3 3 0 0 1 0 6h-2M7 4v2M11 4v2M15 4v2"/></>,
    cart: <><path d="M3 4h2l2.2 11.5a2 2 0 0 0 2 1.5h8.7a2 2 0 0 0 1.9-1.5L21 9H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></>,
    music: <><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    sparkle: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/></>,
    'arrow-right': <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  }
  return <svg {...common}>{paths[name]}</svg>
}

type Expense = { name: string; category: string; amount: number; icon: IconName; time: string }

function App() {
  const [activeKit, setActiveKit] = useState<KitId>('flat')
  const [selected, setSelected] = useState('balance')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Comida')
  const [description, setDescription] = useState('')
  const [toast, setToast] = useState('')
  const [mobileNav, setMobileNav] = useState(false)
  const [showAllSources, setShowAllSources] = useState(false)
  const [expenses, setExpenses] = useState<Expense[]>([
    { name: 'Café de especialidad', category: 'Comida', amount: 4200, icon: 'coffee', time: 'Hoy, 10:42' },
    { name: 'Supermercado Día', category: 'Compras', amount: 18350, icon: 'cart', time: 'Ayer, 18:16' },
    { name: 'Spotify Premium', category: 'Suscripciones', amount: 3499, icon: 'music', time: 'Ayer, 09:24' },
  ])
  const kit = useMemo(() => kits.find((item) => item.id === activeKit) ?? kits[0], [activeKit])
  const KitUI = kitComponents[activeKit]
  const activeSourceIds = [...new Set([...sourcesByKit[activeKit], ...(selected ? sourcesByComponent[selected] ?? [] : [])])]
  const activeSources = sources.filter((source) => activeSourceIds.includes(source.id))
  const visibleSources = showAllSources ? sources : sources.filter((source) => sourcesByKit[activeKit].includes(source.id))
  const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0) + 128450
  const formatMoney = (value: number) => new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(value)

  function addExpense(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = Number(amount.replace(/[^\d]/g, ''))
    if (!value || !description.trim()) {
      setToast('Completá el importe y el concepto para continuar.')
      window.setTimeout(() => setToast(''), 3200)
      return
    }
    const categoryIcon: Record<string, IconName> = { Comida: 'coffee', Compras: 'cart', Transporte: 'arrow-right', Suscripciones: 'music' }
    setExpenses((current) => [{ name: description.trim(), category, amount: value, icon: categoryIcon[category] ?? 'wallet', time: 'Ahora' }, ...current])
    setDescription('')
    setAmount('')
    setToast('Movimiento agregado a la demo.')
    window.setTimeout(() => setToast(''), 2800)
  }

  function goTo(id: string) {
    setMobileNav(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className={`app-shell ${kit.className}`} style={{ '--kit-accent': kit.accent } as CSSProperties} data-kit={kit.id}>
      <aside className={`sidebar ${mobileNav ? 'sidebar--open' : ''}`}>
        <a className="brand" href="#top" aria-label="Forma, inicio" onClick={(event) => { event.preventDefault(); goTo('top') }}>
          <span className="brand-mark"><span /><span /><span /><span /></span>
          <span className="brand-copy"><strong>forma</strong><small>UI STYLE LAB</small></span>
        </a>
        <div className="sidebar-label">ESPACIO DE TRABAJO</div>
        <nav className="primary-nav" aria-label="Navegación principal">
          <button className="nav-link nav-link--active" onClick={() => goTo('top')}><Icon name="grid" /><span>Explorador</span><span className="nav-count">01</span></button>
          <button className="nav-link" onClick={() => goTo('style-gallery')}><Icon name="layers" /><span>Estilos visuales</span></button>
          <button className="nav-link" onClick={() => goTo('component-guide')}><Icon name="book" /><span>Guía de componentes</span></button>
          <button className="nav-link" onClick={() => goTo('sources')}><Icon name="book" /><span>Lecturas y fuentes</span></button>
        </nav>
        <div className="sidebar-divider" />
        <div className="sidebar-label">GUÍA DE EXPLORACIÓN</div>
        <div className="progress-card">
          <div className="progress-top"><span className="progress-icon"><Icon name="sparkle" size={15} /></span><span>Estilos disponibles</span><span className="progress-percent">05</span></div>
          <div className="guide-swatches" aria-label="Cinco estilos visuales"><i /><i /><i /><i /><i /></div>
          <p>Elegí un lenguaje visual y compará la misma tarea con cada kit.</p>
        </div>
        <div className="sidebar-bottom">
          <div className="sidebar-divider" />
          <div className="profile-row"><div className="avatar">L</div><div><strong>Laboratorio</strong><small>Plan de exploración</small></div><button className="icon-button profile-more" aria-label="Más opciones"><span>···</span></button></div>
        </div>
      </aside>

      <main id="top" className="main-area">
        <header className="topbar">
          <button className="mobile-menu icon-button" onClick={() => setMobileNav(!mobileNav)} aria-label="Abrir navegación"><Icon name="menu" /></button>
          <div className="breadcrumb"><span>Laboratorio</span><Icon name="chevron" size={14} /><strong>Explorador</strong></div>
          <div className="topbar-actions"><span className="saved-label"><span className="saved-dot" /> Cambios guardados</span><button className="icon-button top-icon" aria-label="Buscar"><Icon name="search" /></button><button className="icon-button top-icon notification-button" aria-label="Notificaciones"><Icon name="bell" /><i /></button><div className="top-avatar">L</div></div>
        </header>

        <div className="page-content">
          <section className="intro-row">
            <div><div className="eyebrow"><span className="eyebrow-line" /> ESTUDIO INTERACTIVO <span className="eyebrow-index">N.º 01</span></div><h1>Un mismo producto.<br /><span>Cinco formas de verlo.</span></h1><p className="intro-copy">Explorá cómo un lenguaje visual cambia la personalidad de una interfaz sin cambiar lo que podés hacer con ella.</p></div>
            <div className="edition-mark"><span>UI /</span><span>STUDY</span><span className="edition-year">2026</span></div>
          </section>

          <section id="style-gallery" className="style-section" aria-labelledby="style-heading">
            <div className="section-heading"><div><span className="section-kicker">01 — ELEGÍ UN LENGUAJE</span><h2 id="style-heading">Explorá un estilo</h2></div><span className="section-aside">SELECCIONÁ PARA APLICAR <Icon name="arrow-down" size={14} /></span></div>
            <div className="style-list" role="radiogroup" aria-label="Estilo visual">
              {kits.map((item) => <button key={item.id} role="radio" aria-checked={activeKit === item.id} tabIndex={activeKit === item.id ? 0 : -1} className={`style-option ${activeKit === item.id ? 'style-option--active' : ''}`} onClick={() => setActiveKit(item.id)} onKeyDown={(event) => { if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'].includes(event.key)) return; event.preventDefault(); const current = kits.findIndex((candidate) => candidate.id === activeKit); const next = event.key === 'Home' ? 0 : event.key === 'End' ? kits.length - 1 : (current + (event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1) + kits.length) % kits.length; setActiveKit(kits[next].id); event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[next]?.focus() }}>
                <span className={`style-swatch style-swatch--${item.id}`}><i /><i /><i /></span>
                <span className="style-text"><strong>{item.name}</strong><small>{item.descriptor}</small></span>
                <span className="style-number">{item.short}</span>
              </button>)}
            </div>
          </section>

          <section className="demo-section" aria-labelledby="demo-heading">
            <div className="demo-heading"><div><span className="section-kicker">02 — LA MISMA TAREA, OTRO KIT</span><h2 id="demo-heading">Tu dinero, en perspectiva<span className="heading-period">.</span></h2></div><div className="demo-context"><span className="live-indicator" /> DEMO INTERACTIVA <span className="context-divider" /> DATOS FICTICIOS</div></div>
            <div className="workspace-grid">
              <div className="demo-board" aria-label={`Demo con estilo ${kit.name}`}>
                <div className="mock-appbar"><div className="mock-brand"><span className="mini-brand">f.</span><span>cuenta clara</span></div><nav className="mock-navigation" aria-label="Navegación de la cuenta"><KitUI.NavItem current href="#account-overview" onNavigate={(event) => { event.preventDefault(); goTo('account-overview') }}>Resumen</KitUI.NavItem><KitUI.NavItem href="#account-activity" onNavigate={(event) => { event.preventDefault(); goTo('account-activity') }}>Movimientos</KitUI.NavItem></nav><div className="mock-appbar-right"><button aria-label="Buscar en demo"><Icon name="search" size={16} /></button><button className="mock-bell" aria-label="Alertas"><Icon name="bell" size={16} /><i /></button><div className="mock-user">MC</div></div></div>
                <div className="mock-content">
                  <div id="account-overview" className="mock-welcome"><div><span className="mock-date">MARTES, 09 DIC</span><h3>Buen día, Martina <span>✳</span></h3><p>Este es el resumen de tus finanzas.</p></div><button className="mock-period" aria-label="Período actual">Este mes <span>⌄</span></button></div>
                  <div className="dashboard-grid">
                    <KitUI.SummaryCard className="balance-card" inspected={selected === 'balance'} onInspect={() => setSelected('balance')} label="Inspeccionar tarjeta de saldo">
                      <div className="balance-head"><span>Saldo disponible</span><span className="balance-dots">···</span></div><div className="balance-value">$ 1.284.500<span>,00</span></div><div className="balance-foot"><span className="balance-chip"><Icon name="arrow-up" size={13} /> 8,4%</span><span>vs. mes pasado</span><svg className="sparkline" viewBox="0 0 116 36" fill="none" aria-label="Tendencia ascendente"><path d="M1 29.5C13 26 15 28 24 19S37 21 45 18 56 24 67 13 79 17 88 8 101 10 115 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M1 29.5C13 26 15 28 24 19S37 21 45 18 56 24 67 13 79 17 88 8 101 10 115 2V36H1V29.5Z" fill="url(#fade)"/><defs><linearGradient id="fade" x1="58" y1="2" x2="58" y2="36" gradientUnits="userSpaceOnUse"><stop stopColor="currentColor" stopOpacity=".18"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/></linearGradient></defs></svg></div>
                    </KitUI.SummaryCard>
                    <KitUI.SummaryCard className="spent-card" inspected={selected === 'activity'} onInspect={() => setSelected('activity')} label="Inspeccionar resumen de gastos"><span className="spent-topline"><span>Gastos del mes</span><span className="spent-icon"><Icon name="arrow-down" size={16} /></span></span><strong>{formatMoney(totalSpent)}</strong><span className="spent-caption"><KitUI.StatusBadge className="spent-change" tone="warning">+12,2%</KitUI.StatusBadge> respecto al mes anterior</span><span className="spent-bar"><i /></span></KitUI.SummaryCard>
                  </div>
                  <div className="lower-grid">
                    <section className="entry-card">
                      <div className="card-heading"><div><span className="card-eyebrow">UN MOVIMIENTO DE PRUEBA</span><h4>Registrar un gasto</h4></div><span className="form-step">01 / 01</span></div>
                      <form onSubmit={addExpense}>
                        <span className={`kit-field-wrap inspectable ${selected === 'field' ? 'is-inspected' : ''}`} onClick={() => setSelected('field')}><KitUI.TextField id="expense-amount" label="¿Cuánto gastaste?" inputMode="numeric" placeholder="0,00" prefix="$" suffix="ARS" value={amount} onChange={setAmount} onFocus={() => setSelected('field')} /></span>
                        <span className={`kit-field-wrap inspectable ${selected === 'category' ? 'is-inspected' : ''}`} onClick={() => setSelected('category')}><KitUI.SelectField id="expense-category" label="Categoría" value={category} options={[{ label: 'Comida', value: 'Comida' }, { label: 'Compras', value: 'Compras' }, { label: 'Transporte', value: 'Transporte' }, { label: 'Suscripciones', value: 'Suscripciones' }]} onChange={setCategory} onFocus={() => setSelected('category')} /></span>
                        <span className="kit-field-wrap kit-field-wrap--wide"><KitUI.TextField id="expense-description" label="Concepto" placeholder="Ej. Almuerzo con el equipo" value={description} onChange={setDescription} /></span>
                        <KitUI.Button className="primary-button" type="submit"><Icon name="plus" size={17} /> Agregar movimiento <span className="button-arrow"><Icon name="arrow-right" size={15} /></span></KitUI.Button>
                      </form>
                      <KitUI.Alert inspected={selected === 'notice'} onInspect={() => setSelected('notice')} label="Inspeccionar aviso de presupuesto"><span className="notice-icon"><Icon name="check" size={15} /></span><span className="notice-copy"><strong>Vas bien con tu presupuesto</strong><small>Te queda un 68% para este mes.</small></span><Icon name="chevron" size={14} /></KitUI.Alert>
                    </section>
                    <section id="account-activity" className={`activity-card inspectable ${selected === 'activity' ? 'is-inspected' : ''}`} onClick={() => setSelected('activity')} aria-label="Inspeccionar actividad reciente">
                      <div className="activity-heading"><div><span className="card-eyebrow">TU ACTIVIDAD</span><h4>Movimientos recientes</h4></div><button className="more-link" onClick={(event) => { event.stopPropagation(); setToast('Esta vista reúne los movimientos de ejemplo.'); window.setTimeout(() => setToast(''), 2500) }}>Ver todos <Icon name="arrow-right" size={14} /></button></div>
                      <div className="activity-list">{expenses.slice(0, 4).map((expense, index) => <div className="activity-row" key={`${expense.name}-${index}`}><span className={`activity-icon activity-icon--${expense.category.toLowerCase()}`}><Icon name={expense.icon} size={17} /></span><span className="activity-copy"><strong>{expense.name}</strong><small>{expense.category} <i /> {expense.time}</small></span><span className="activity-amount">− {formatMoney(expense.amount)}</span></div>)}</div>
                      <div className="activity-foot"><span className="activity-tick" /> DATOS DE MUESTRA · NO REPRESENTAN CUENTAS REALES</div>
                    </section>
                  </div>
                </div>
                <div className="demo-board-footer"><span><span className="live-indicator" /> Vista previa en vivo</span><span className="board-shortcut">Cambios instantáneos <Icon name="sparkle" size={13} /></span></div>
              </div>

              <aside id="component-guide" className="inspector-panel" aria-live="polite">
                <div className="inspector-top"><span className="section-kicker">03 — MIRÁ DE CERCA</span><button className="inspector-close" aria-label="Cerrar detalle" onClick={() => setSelected('') }><Icon name="close" size={16} /></button></div>
                {selected && componentNotes[selected] ? <><span className="inspector-index">COMPONENTE / 0{Object.keys(componentNotes).indexOf(selected) + 1}</span><h3>{componentNotes[selected].title}</h3><div className="inspector-style"><span className="inspector-color" style={{ background: kit.accent }} />{kit.name}<Icon name="chevron" size={14} /></div><div className="inspector-rule" /><div className="inspector-block"><span>RASGO VISUAL</span><p>{componentNotes[selected].trait}</p></div><div className="inspector-block"><span>INTENCIÓN</span><p>{componentNotes[selected].intent}</p></div><div className="inspector-block inspector-risk"><span>QUÉ OBSERVAR</span><p>{componentNotes[selected].risk}</p></div><div className="inspector-source-list"><span className="section-kicker">FUENTES RELACIONADAS</span>{activeSources.slice(0, 3).map((source) => <a key={source.id} href={source.url} target="_blank" rel="noreferrer">{source.author} · {source.year}<Icon name="arrow-right" size={12} /></a>)}</div><div className="inspector-tip"><Icon name="sparkle" size={15} /><p>Las fuentes describen el estilo o criterios generales; no prueban que este componente mejore la usabilidad.</p></div></> : <div className="inspector-empty"><span className="empty-symbol">＋</span><strong>Elegí un componente</strong><p>Seleccioná una parte de la demo para entender las decisiones detrás de su diseño.</p></div>}
                <div className="inspector-bottom"><span className="source-marker">i</span><p>Descripción visual. No implica un resultado de usabilidad.</p></div>
              </aside>
            </div>
          </section>

          <section className="style-notes" aria-label="Ficha del estilo actual"><div className="notes-label"><span className="section-kicker">FICHA DEL ESTILO</span><span className="notes-number">/ {kit.short}</span></div><div className="notes-main"><div><span className="style-current">AHORA ESTÁS EXPLORANDO</span><h2>{kit.name}<span className="heading-period">.</span></h2><p>{kit.description}</p></div><div className="principles-grid">{[['FORMA', kit.form], ['PROFUNDIDAD', kit.depth], ['SUPERFICIE', kit.surface]].map(([label, value]) => <div className="principle" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div></div><div className="notes-bottom"><div><span className="notes-good">✳</span><p><strong>Puede funcionar bien para</strong>{kit.bestFor}</p></div><div><span className="notes-watch">!</span><p><strong>Un punto para revisar</strong>{kit.watchOut}</p></div><a href="#component-guide" onClick={(event) => { event.preventDefault(); goTo('component-guide') }}>Explorar componentes <Icon name="arrow-right" size={15} /></a></div></section>

          <section id="sources" className="bibliography" aria-labelledby="sources-heading">
            <div className="bibliography-heading"><div><span className="section-kicker">04 — CONTEXTO Y EVIDENCIA</span><h2 id="sources-heading">Lecturas y fuentes</h2><p>Referencias para entender el estilo activo y revisar decisiones de contraste. Las descripciones estéticas no son resultados universales de usabilidad.</p></div><button className="sources-toggle" type="button" aria-expanded={showAllSources} onClick={() => setShowAllSources((value) => !value)}>{showAllSources ? 'Ver solo este estilo' : `Ver bibliografía completa (${sources.length})`}<Icon name="arrow-right" size={14} /></button></div>
            <div className="bibliography-list">{visibleSources.map((source) => <article className="source-entry" key={source.id}><div className="source-entry-meta"><span>{source.kind}</span><span>{source.year}</span></div><h3><a href={source.url} target="_blank" rel="noreferrer">{source.title}<Icon name="arrow-up" size={13} /></a></h3><p className="source-author">{source.author}</p><p>{source.note}</p></article>)}</div>
            <p className="bibliography-note">Las fuentes se ofrecen como punto de partida. Revisá el estudio original y su contexto antes de generalizar sus hallazgos.</p>
          </section>

          <footer className="page-footer"><span>FORMA <i>—</i> UN ESTUDIO DE LENGUAJES VISUALES</span><span>HECHO PARA OBSERVAR, PROBAR Y PREGUNTAR <span className="footer-sparkle">✳</span></span></footer>
        </div>
      </main>
      {toast && <div className="toast-message" role="status"><span><Icon name="check" size={16} /></span>{toast}</div>}
    </div>
  )
}

export default App
