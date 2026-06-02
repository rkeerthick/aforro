import { useState, useEffect, useMemo } from 'react'

const statusMap = (id) => {
  const statuses = ['Delivered', 'Processing', 'Shipped', 'Cancelled', 'Pending']
  return statuses[id % statuses.length]
}

const statusStyles = {
  Delivered: 'bg-emerald-100 text-emerald-700',
  Processing: 'bg-amber-100 text-amber-700',
  Shipped: 'bg-blue-100 text-blue-700',
  Cancelled: 'bg-red-100 text-red-600',
  Pending: 'bg-slate-100 text-slate-600',
}

const amounts = [29.99, 49.5, 89.0, 124.99, 59.99, 199.0, 14.99, 74.5, 39.99, 249.0]

export default function OrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortField, setSortField] = useState(null)
  const [sortDir, setSortDir] = useState('asc')

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error ${res.status}`)
        return res.json()
      })
      .then((data) => {
        setOrders(data.slice(0, 50))
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField(field)
      setSortDir('asc')
    }
  }

  const filtered = useMemo(() => {
    let result = orders.map((o) => ({
      id: `#ORD-${String(o.id).padStart(3, '0')}`,
      rawId: o.id,
      customer: `User ${o.userId}`,
      item: o.title.charAt(0).toUpperCase() + o.title.slice(1, 40),
      amount: amounts[o.id % amounts.length],
      status: statusMap(o.id),
    }))

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (o) => o.id.toLowerCase().includes(q) || o.item.toLowerCase().includes(q)
      )
    }

    if (statusFilter !== 'all') {
      result = result.filter((o) => o.status === statusFilter)
    }

    if (sortField) {
      result.sort((a, b) => {
        let av = a[sortField]
        let bv = b[sortField]
        if (sortField === 'amount') {
          return sortDir === 'asc' ? av - bv : bv - av
        }
        return sortDir === 'asc'
          ? String(av).localeCompare(String(bv))
          : String(bv).localeCompare(String(av))
      })
    }

    return result
  }, [orders, search, statusFilter, sortField, sortDir])

  if (loading) return <LoadingSpinner label="Loading orders..." />
  if (error) return <ErrorState message={error} />

  return (
    <div className="space-y-4">
      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {['Delivered', 'Processing', 'Shipped', 'Cancelled'].map((s) => {
          const count = orders.filter((o) => statusMap(o.id) === s).length
          const colorMap = {
            Delivered: 'text-emerald-600 bg-emerald-50',
            Processing: 'text-amber-600 bg-amber-50',
            Shipped: 'text-blue-600 bg-blue-50',
            Cancelled: 'text-red-600 bg-red-50',
          }
          return (
            <div key={s} className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
              <p className="text-sm text-slate-500">{s}</p>
              <p className={`text-2xl font-bold mt-1 ${colorMap[s].split(' ')[0]}`}>{count}</p>
            </div>
          )
        })}
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="relative flex-1 min-w-0">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order ID or item..."
            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300 transition"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white min-w-[150px]"
        >
          <option value="all">All Statuses</option>
          {['Delivered', 'Processing', 'Shipped', 'Cancelled', 'Pending'].map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <span className="text-sm text-slate-400 whitespace-nowrap">{filtered.length} of {orders.length} orders</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <SortTh label="Order ID" field="id" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                <SortTh label="Customer" field="customer" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">Item</th>
                <SortTh label="Amount" field="amount" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center text-slate-400 text-sm">No orders match your search.</td>
                </tr>
              ) : (
                filtered.map((order) => (
                  <tr key={order.rawId} className="hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-3.5 font-medium text-slate-700">{order.id}</td>
                    <td className="px-5 py-3.5 text-slate-600">{order.customer}</td>
                    <td className="px-5 py-3.5 text-slate-500 hidden md:table-cell truncate max-w-[260px]">{order.item}</td>
                    <td className="px-5 py-3.5 font-semibold text-slate-800">${order.amount.toFixed(2)}</td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[order.status]}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function SortTh({ label, field, sortField, sortDir, onSort }) {
  const active = sortField === field
  return (
    <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">
      <button onClick={() => onSort(field)} className="flex items-center gap-1 hover:text-slate-700 transition">
        {label}
        <span className={active ? 'text-indigo-500' : 'text-slate-300'}>
          {active && sortDir === 'desc' ? '↓' : '↑'}
        </span>
      </button>
    </th>
  )
}

function LoadingSpinner({ label }) {
  return (
    <div className="flex flex-col items-center justify-center h-64 gap-3">
      <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
      <p className="text-slate-500 text-sm">{label}</p>
    </div>
  )
}

function ErrorState({ message }) {
  return (
    <div className="flex flex-col items-center justify-center h-64 gap-3">
      <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
        <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <p className="text-slate-700 font-medium">Failed to load data</p>
      <p className="text-slate-400 text-sm">{message}</p>
    </div>
  )
}
