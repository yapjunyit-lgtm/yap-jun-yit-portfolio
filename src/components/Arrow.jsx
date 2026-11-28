export default function Arrow({ direction = 'up-right', ...props }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" style={{ transform: direction === 'down' ? 'rotate(135deg)' : undefined }} {...props}><path d="M5 19 19 5M5 5h14v14" /></svg>
}
