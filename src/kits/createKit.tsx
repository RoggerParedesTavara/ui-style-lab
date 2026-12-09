import type { AnchorHTMLAttributes, ChangeEvent } from 'react'
import type { KitComponentContract } from './contract'
import type { KitId } from '../kits'

export function createKit(id: Exclude<KitId, 'flat'>): KitComponentContract {
  const prefix = `kit-${id}`
  const Ornament = ({ kind }: { kind: string }) => <span className={`${prefix}__ornament ${prefix}__ornament--${kind}`} aria-hidden="true" />

  return {
    Button: ({ children, className = '', variant = 'primary', ...props }) => (
      <button {...props} className={`kit-button ${prefix}__button ${prefix}__button--${variant} ${className}`.trim()} data-kit-part="button">
        <Ornament kind="button" />{children}
      </button>
    ),
    TextField: ({ id: fieldId, label, value, onChange, onFocus, placeholder, prefix: leading, suffix, inputMode = 'text' }) => (
      <label className={`field-label ${prefix}__field`} htmlFor={fieldId} data-kit-part="field">
        {label}<span className={`input-shell ${prefix}__input-shell`}>
          {leading && <span className="currency-sign" aria-hidden="true">{leading}</span>}
          <input id={fieldId} type="text" inputMode={inputMode} placeholder={placeholder} value={value} onFocus={onFocus} onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)} />
          {suffix && <span className="input-suffix" aria-hidden="true">{suffix}</span>}<Ornament kind="field" />
        </span>
      </label>
    ),
    SelectField: ({ id: fieldId, label, value, options, onChange, onFocus }) => (
      <label className={`field-label ${prefix}__field`} htmlFor={fieldId} data-kit-part="select">
        {label}<span className={`select-shell ${prefix}__select-shell`}>
          <span className="category-dot" aria-hidden="true" /><select id={fieldId} value={value} onFocus={onFocus} onChange={(event: ChangeEvent<HTMLSelectElement>) => onChange(event.target.value)}>{options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select>
          <span className="select-caret" aria-hidden="true">⌄</span><Ornament kind="select" />
        </span>
      </label>
    ),
    SummaryCard: ({ children, className = '', inspected = false, label, onInspect }) => (
      <button type="button" className={`${prefix}__summary-card inspectable ${inspected ? 'is-inspected' : ''} ${className}`.trim()} onClick={onInspect} aria-label={label} data-kit-part="summary-card">
        <Ornament kind="card-edge" />{children}<Ornament kind="card-corner" />
      </button>
    ),
    StatusBadge: ({ children, className = '', tone = 'neutral' }) => (
      <span className={`${prefix}__status-badge ${prefix}__status-badge--${tone} ${className}`.trim()} data-kit-part="status-badge"><Ornament kind="badge" />{children}</span>
    ),
    Alert: ({ children, className = '', inspected = false, label, onInspect }) => (
      <button type="button" className={`budget-notice ${prefix}__alert inspectable ${inspected ? 'is-inspected' : ''} ${className}`.trim()} onClick={onInspect} aria-label={label} data-kit-part="alert">
        <Ornament kind="alert-edge" />{children}<Ornament kind="alert-mark" />
      </button>
    ),
    NavItem: ({ children, current = false, href, onNavigate, ...props }) => (
      <a {...props as AnchorHTMLAttributes<HTMLAnchorElement>} href={href} onClick={onNavigate} className={`${prefix}__nav-item ${current ? 'is-current' : ''}`} data-kit-part="nav-item"><Ornament kind="nav" />{children}</a>
    ),
  }
}
