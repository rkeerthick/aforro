import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend,
} from 'recharts'

const monthlyData = [
  { month: 'Jan', revenue: 32000, orders: 280 },
  { month: 'Feb', revenue: 27500, orders: 240 },
  { month: 'Mar', revenue: 41200, orders: 370 },
  { month: 'Apr', revenue: 38800, orders: 340 },
  { month: 'May', revenue: 45600, orders: 410 },
  { month: 'Jun', revenue: 52000, orders: 460 },
  { month: 'Jul', revenue: 49300, orders: 430 },
  { month: 'Aug', revenue: 58100, orders: 510 },
  { month: 'Sep', revenue: 54700, orders: 480 },
  { month: 'Oct', revenue: 63400, orders: 560 },
  { month: 'Nov', revenue: 71200, orders: 620 },
  { month: 'Dec', revenue: 68900, orders: 600 },
]

const categoryData = [
  { category: 'Electronics', sales: 42 },
  { category: 'Clothing', sales: 28 },
  { category: 'Books', sales: 15 },
  { category: 'Home', sales: 35 },
  { category: 'Sports', sales: 22 },
]

const formatCurrency = (v) => `$${(v / 1000).toFixed(0)}k`

export function RevenueAreaChart() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-semibold text-slate-800">Revenue Overview</h3>
          <p className="text-sm text-slate-400 mt-0.5">Monthly revenue for 2024</p>
        </div>
        <select className="text-xs border border-slate-200 rounded-lg px-2 py-1.5 text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white">
          <option>This Year</option>
          <option>Last Year</option>
        </select>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={monthlyData} margin={{ top: 4, right: 4, bottom: 0, left: -10 }}>
          <defs>
            <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={formatCurrency} tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <Tooltip
            formatter={(v) => [`$${v.toLocaleString()}`, 'Revenue']}
            contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }}
          />
          <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fill="url(#revenueGrad)" dot={false} activeDot={{ r: 5 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function SalesByCategoryChart() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
      <div className="mb-5">
        <h3 className="text-base font-semibold text-slate-800">Sales by Category</h3>
        <p className="text-sm text-slate-400 mt-0.5">Units sold per category</p>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={categoryData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis dataKey="category" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <Tooltip
            formatter={(v) => [v, 'Units']}
            contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }}
          />
          <Bar dataKey="sales" fill="#818cf8" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
