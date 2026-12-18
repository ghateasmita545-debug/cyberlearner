const tones = {
  success: {
    wrapper: 'border-cyber-blue/20 bg-cyber-blue-soft/50',
    accent: 'bg-cyber-blue',
    title: 'text-cyber-blue-dark',
    body: 'text-cyber-brown-muted',
  },
  warning: {
    wrapper: 'border-cyber-red/20 bg-cyber-red-soft/40',
    accent: 'bg-cyber-red',
    title: 'text-cyber-red',
    body: 'text-cyber-brown-muted',
  },
}

function FeedbackMessage({ tone = 'success', title, children }) {
  const styles = tones[tone] || tones.success

  return (
    <div className={`feedback-message-in mt-4 flex gap-3 rounded-xl border px-4 py-3 ${styles.wrapper}`} role="status">
      <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${styles.accent}`} />
      <div>
        <p className={`text-sm font-semibold ${styles.title}`}>{title}</p>
        {children && <p className={`mt-1 text-sm leading-relaxed ${styles.body}`}>{children}</p>}
      </div>
    </div>
  )
}

export default FeedbackMessage
