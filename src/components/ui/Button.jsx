const variants = {
  primary:
    'bg-cyber-blue text-white hover:bg-cyber-blue-dark shadow-sm focus-visible:outline-cyber-blue',
  secondary:
    'bg-white text-cyber-brown border border-cyber-border hover:bg-cyber-surface-muted hover:border-cyber-border-dark focus-visible:outline-cyber-blue',
  ghost:
    'bg-transparent text-cyber-brown-muted hover:bg-white hover:text-cyber-brown focus-visible:outline-cyber-blue',
  danger:
    'bg-cyber-red-soft text-cyber-red border border-cyber-red/20 hover:bg-[#F7DDDA] focus-visible:outline-cyber-red',
}

const sizes = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-5 py-3 text-sm',
}

function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  disabled = false,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-150 hover:-translate-y-px hover:shadow-sm active:translate-y-0 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-none disabled:active:scale-100 ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
