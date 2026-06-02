const orders = [
  { id: '#ORD-001', customer: 'Alice Johnson', product: 'Wireless Headphones', amount: '$129.99', status: 'Delivered', date: 'Dec 12, 2024' },
  { id: '#ORD-002', customer: 'Bob Martinez', product: 'Running Shoes', amount: '$89.50', status: 'Processing', date: 'Dec 11, 2024' },
  { id: '#ORD-003', customer: 'Carol White', product: 'Coffee Maker', amount: '$74.00', status: 'Shipped', date: 'Dec 11, 2024' },
  { id: '#ORD-004', customer: 'David Kim', product: 'Desk Lamp', amount: '$45.99', status: 'Delivered', date: 'Dec 10, 2024' },
  { id: '#ORD-005', customer: 'Eva Brown', product: 'Yoga Mat', amount: '$32.00', status: 'Cancelled', date: 'Dec 10, 2024' },
]

const statusStyles = {
  Delivered: 'bg-emerald-100 text-emerald-700',
  Processing: 'bg-amber-100 text-amber-700',
  Shipped: 'bg-blue-100 text-blue-700',
  Cancelled: 'bg-red-100 text-red-600',
}

export default function RecentOrders() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <h3 className="text-base font-semibold text-slate-800">Recent Orders</h3>
        <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium transition">View all</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50">
              <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Order ID</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Customer</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">Product</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Amount</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3.5 font-medium text-slate-700">{order.id}</td>
                <td className="px-5 py-3.5 text-slate-600">{order.customer}</td>
                <td className="px-5 py-3.5 text-slate-600 hidden md:table-cell">{order.product}</td>
                <td className="px-5 py-3.5 font-semibold text-slate-800">{order.amount}</td>
                <td className="px-5 py-3.5">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[order.status]}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-slate-500 hidden lg:table-cell">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
