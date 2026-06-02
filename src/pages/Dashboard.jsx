import MetricCard from '../components/MetricCard'
import { RevenueAreaChart, SalesByCategoryChart } from '../components/RevenueChart'
import RecentOrders from '../components/RecentOrders'

const metrics = [
  {
    title: 'Total Revenue',
    value: '$63,400',
    change: '+12.5',
    changeLabel: 'vs last month',
    icon: '💰',
    iconBg: 'bg-indigo-50',
    iconColor: '',
  },
  {
    title: 'Total Orders',
    value: '2,345',
    change: '+8.2',
    changeLabel: 'vs last month',
    icon: '🛒',
    iconBg: 'bg-emerald-50',
    iconColor: '',
  },
  {
    title: 'New Customers',
    value: '1,234',
    change: '+5.4',
    changeLabel: 'vs last month',
    icon: '👥',
    iconBg: 'bg-blue-50',
    iconColor: '',
  },
  {
    title: 'Conversion Rate',
    value: '3.24%',
    change: '-1.2',
    changeLabel: 'vs last month',
    icon: '📈',
    iconBg: 'bg-amber-50',
    iconColor: '',
  },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <MetricCard key={m.title} {...m} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <RevenueAreaChart />
        </div>
        <div>
          <SalesByCategoryChart />
        </div>
      </div>

      {/* Recent Orders */}
      <RecentOrders />
    </div>
  )
}
