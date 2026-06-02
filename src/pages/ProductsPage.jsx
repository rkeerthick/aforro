import { useState, useEffect, useMemo } from 'react'

const categories = ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports']
const categoryOf = (id) => categories[id % categories.length]
const priceOf = (id) => ((id * 17 + 5) % 200 + 9.99).toFixed(2)
const stockOf = (id) => (id * 13) % 150
const ratingOf = (id) => (3 + (id % 20) / 10).toFixed(1)

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [sortField, setSortField] = useState(null)
  const [sortDir, setSortDir] = useState('asc')

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error ${res.status}`)
        return res.json()
      })
      .then((data) => {
        setProducts(data.slice(0, 50))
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
    let result = products.map((p) => ({
      id: p.id,
      sku: `SKU-${String(p.id).padStart(4, '0')}`,
      name: p.title.charAt(0).toUpperCase() + p.title.slice(1, 50),
      category: categoryOf(p.id),
      price: parseFloat(priceOf(p.id)),
      stock: stockOf(p.id),
      rating: parseFloat(ratingOf(p.id)),
    }))

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
      )
    }

    if (categoryFilter !== 'all') {
      result = result.filter((p) => p.category === categoryFilter)
    }

    if (sortField) {
      result.sort((a, b) => {
        const av = a[sortField]
        const bv = b[sortField]
        if (typeof av === 'number') return sortDir === 'asc' ? av - bv : bv - av
        return sortDir === 'asc'
          ? String(av).localeCompare(String(bv))
          : String(bv).localeCompare(String(av))
      })
    }

    return result
  }, [products, search, categoryFilter, sortField, sortDir])

  if (loading) return <LoadingSpinner label="Loading products..." />
  if (error) return <ErrorState message={error} />

  const totalValue = products.reduce((sum, p) => sum + parseFloat(priceOf(p.id)) * stockOf(p.id), 0)
  const lowStock = products.filter((p) => stockOf(p.id) < 20).length

  return (
    <div className="space-y-4">
      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <SummaryCard label="Total Products" value={products.length} color="text-indigo-600" bg="bg-indigo-50" />
        <SummaryCard label="Categories" value={categories.length} color="text-blue-600" bg="bg-blue-50" />
        <SummaryCard label="Low Stock" value={lowStock} color="text-amber-600" bg="bg-amber-50" />
        <SummaryCard label="Inventory Value" value={`$${(totalValue / 1000).toFixed(1)}k`} color="text-emerald-600" bg="bg-emerald-50" />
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
            placeholder="Search by name or SKU..."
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
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="text-sm border border-slate-200 rounded-lg px-3 py-2 text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white min-w-[160px]"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <span className="text-sm text-slate-400 whitespace-nowrap">{filtered.length} of {products.length} products</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">SKU</th>
                <SortTh label="Name" field="name" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                <SortTh label="Category" field="category" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                <SortTh label="Price" field="price" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                <SortTh label="Stock" field="stock" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                <SortTh label="Rating" field="rating" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-slate-400 text-sm">No products match your search.</td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-3.5 font-mono text-xs text-slate-500">{p.sku}</td>
                    <td className="px-5 py-3.5 font-medium text-slate-800 max-w-[260px] truncate">{p.name}</td>
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700">
                        {p.category}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-slate-800">${p.price.toFixed(2)}</td>
                    <td className="px-5 py-3.5">
                      <span className={`font-medium ${p.stock < 20 ? 'text-amber-600' : 'text-slate-700'}`}>
                        {p.stock < 20 && <span className="mr-1">⚠</span>}
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1.5">
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <svg key={star} className={`w-3.5 h-3.5 ${star <= Math.round(p.rating) ? 'text-amber-400' : 'text-slate-200'}`} fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <span className="text-xs text-slate-500">{p.rating}</span>
                      </div>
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

function SummaryCard({ label, value, color, bg }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
      <p className="text-sm text-slate-500">{label}</p>
      <p className={`text-2xl font-bold mt-1 ${color}`}>{value}</p>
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
