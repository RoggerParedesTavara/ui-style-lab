import type { AnchorHTMLAttributes, ChangeEvent } from 'react'
import type {
  KitAlertProps,
  KitButtonProps,
  KitComponentContract,
  KitNavItemProps,
  KitSelectProps,
  KitStatusBadgeProps,
  KitSummaryCardProps,
  KitTextFieldProps,
} from './contract'

function Button({ children, className = '', variant = 'primary', ...props }: KitButtonProps) {
  return <button {...props} className={`kit-button kit-flat__button kit-flat__button--${variant} ${className}`.trim()} />
}

function TextField({ id, label, value, onChange, onFocus, placeholder, prefix, suffix, inputMode = 'text' }: KitTextFieldProps) {
  return (
    <label className="field-label kit-flat__field" htmlFor={id}>
      {label}
      <span className="input-shell">
        {prefix && <span className="currency-sign" aria-hidden="true">{prefix}</span>}
        <input id={id} type="text" inputMode={inputMode} placeholder={placeholder} value={value} onFocus={onFocus} onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)} />
        {suffix && <span className="input-suffix" aria-hidden="true">{suffix}</span>}
      </span>
    </label>
  )
}

function SelectField({ id, label, value, options, onChange, onFocus }: KitSelectProps) {
  return (
    <label className="field-label kit-flat__field" htmlFor={id}>
      {label}
      <span className="select-shell">
        <span className="category-dot" aria-hidden="true" />
        <select id={id} value={value} onFocus={onFocus} onChange={(event: ChangeEvent<HTMLSelectElement>) => onChange(event.target.value)}>
          {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
        <span className="select-caret" aria-hidden="true">⌄</span>
      </span>
    </label>
  )
}

function SummaryCard({ children, className = '', inspected = false, label, onInspect }: KitSummaryCardProps) {
  return (
    <button type="button" className={`kit-flat__summary-card inspectable ${inspected ? 'is-inspected' : ''} ${className}`.trim()} onClick={onInspect} aria-label={label}>
      {children}
    </button>
  )
}

function StatusBadge({ children, className = '', tone = 'neutral' }: KitStatusBadgeProps) {
  return <span className={`kit-flat__status-badge kit-flat__status-badge--${tone} ${className}`.trim()}>{children}</span>
}

function Alert({ children, className = '', inspected = false, label, onInspect }: KitAlertProps) {
  return (
    <button type="button" className={`budget-notice kit-flat__alert inspectable ${inspected ? 'is-inspected' : ''} ${className}`.trim()} onClick={onInspect} aria-label={label}>
      {children}
    </button>
  )
}

function NavItem({ children, current = false, href, onNavigate, ...props }: KitNavItemProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a {...props} href={href} onClick={onNavigate} className={`kit-flat__nav-item ${current ? 'is-current' : ''}`}>{children}</a>
}

export const FlatKit: KitComponentContract = {
  Button,
  TextField,
  SelectField,
  SummaryCard,
  StatusBadge,
  Alert,
  NavItem,
}

