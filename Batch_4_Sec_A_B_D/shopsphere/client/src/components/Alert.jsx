const styles = {
  error: 'bg-rose-50 text-rose-700 ring-rose-200',
  success: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  info: 'bg-indigo-50 text-indigo-700 ring-indigo-200',
}

export default function Alert({ type = 'error', children }) {
  if (!children) return null

  return (
    <div role="alert" className={`rounded-lg px-4 py-3 text-sm ring-1 ring-inset ${styles[type]}`}>
      {children}
    </div>
  )
}
