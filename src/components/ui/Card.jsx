function Card({ children, className = '', padding = 'p-5 sm:p-6', as: Component = 'div' }) {
  return (
    <Component
      className={`rounded-2xl border border-cyber-border bg-white shadow-card ${padding} ${className}`}
    >
      {children}
    </Component>
  )
}

export default Card
