function Card({ children, className = '', padding = 'p-5 sm:p-6', as: Component = 'div' }) {
  return (
    <Component
      className={`rounded-2xl border border-cyber-border bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover ${padding} ${className}`}
    >
      {children}
    </Component>
  )
}

export default Card
