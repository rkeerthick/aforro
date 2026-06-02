export default function MetricCard({ title, value, change, changeLabel, icon, iconBg, iconColor }) {
  const isPositive = parseFloat(change) >= 0

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 flex items-start justify-between">
      <div className="flex-1">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
        <div className="flex items-center gap-1 mt-2">
          <span className={`text-xs font-semibold flex items-center gap-0.5 ${isPositive ? 'text-emerald-600' : 'text-red-500'}`}>
            {isPositive ? (
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
              </svg>
            ) : (
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
            )}
            {Math.abs(parseFloat(change))}%
          </span>
          <span className="text-xs text-slate-400">{changeLabel}</span>
        </div>
      </div>
      <div className={`w-11 h-11 rounded-xl ${iconBg} flex items-center justify-center flex-shrink-0`}>
        <span className={`text-xl ${iconColor}`}>{icon}</span>
      </div>
    </div>
  )
}
