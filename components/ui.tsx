import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost'

export function buttonClasses(variant: Variant = 'primary', className?: string) {
  return cn(
    'group inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60',
    variant === 'primary' && 'bg-fg text-bg hover:bg-fg/85',
    variant === 'secondary' && 'border border-border-strong bg-surface text-fg hover:border-fg-subtle hover:bg-surface-hover',
    variant === 'ghost' && 'text-fg-muted hover:bg-surface-hover hover:text-fg',
    className,
  )
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant }

export function ButtonLink({ variant = 'primary', className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClasses(variant, className)} {...props} />
}

/** External link that always opens safely in a new tab. */
export function ExternalLink({
  href,
  children,
  className,
  showIcon = true,
  ...rest
}: ComponentProps<'a'> & { href: string; showIcon?: boolean }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn('group inline-flex items-center gap-1', className)} {...rest}>
      {children}
      {showIcon && (
        <ArrowUpRight
          aria-hidden="true"
          className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  className,
}: {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  id?: string
  className?: string
}) {
  return (
    <div className={cn('max-w-2xl', className)} data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-fg text-balance sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-fg-muted text-pretty sm:text-lg">{description}</p>}
    </div>
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-border bg-bg-subtle px-2 py-0.5 font-mono text-[0.75rem] leading-5 text-fg-muted">
      {children}
    </span>
  )
}
