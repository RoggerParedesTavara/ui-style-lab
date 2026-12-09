import type { ComponentType, ReactNode } from 'react'

export type KitButtonProps = {
  children: ReactNode
  className?: string
  disabled?: boolean
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'secondary'
}

export type KitTextFieldProps = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  onFocus?: () => void
  placeholder?: string
  prefix?: ReactNode
  suffix?: ReactNode
  inputMode?: 'text' | 'numeric' | 'decimal' | 'email' | 'tel' | 'url' | 'search'
}

export type KitSelectOption = { label: string; value: string }

export type KitSelectProps = {
  id: string
  label: string
  value: string
  options: KitSelectOption[]
  onChange: (value: string) => void
  onFocus?: () => void
}

export type KitSummaryCardProps = {
  children: ReactNode
  className?: string
  inspected?: boolean
  label: string
  onInspect: () => void
}

export type KitStatusBadgeProps = {
  children: ReactNode
  className?: string
  tone?: 'positive' | 'neutral' | 'warning'
}

export type KitAlertProps = {
  children: ReactNode
  className?: string
  inspected?: boolean
  label: string
  onInspect: () => void
}

export type KitNavItemProps = {
  children: ReactNode
  current?: boolean
  href: string
  onNavigate?: (event: import('react').MouseEvent<HTMLAnchorElement>) => void
}

export type KitComponentContract = {
  Button: ComponentType<KitButtonProps>
  TextField: ComponentType<KitTextFieldProps>
  SelectField: ComponentType<KitSelectProps>
  SummaryCard: ComponentType<KitSummaryCardProps>
  StatusBadge: ComponentType<KitStatusBadgeProps>
  Alert: ComponentType<KitAlertProps>
  NavItem: ComponentType<KitNavItemProps>
}
