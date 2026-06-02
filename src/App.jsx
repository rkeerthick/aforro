import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import UsersPage from './pages/UsersPage'
import OrdersPage from './pages/OrdersPage'
import ProductsPage from './pages/ProductsPage'

export default function App() {
  const [activePage, setActivePage] = useState('dashboard')

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header activePage={activePage} />
        <main className="flex-1 overflow-y-auto p-6">
          {activePage === 'dashboard' && <Dashboard />}
          {activePage === 'customers' && <UsersPage />}
          {activePage === 'orders' && <OrdersPage />}
          {activePage === 'products' && <ProductsPage />}
          {['analytics', 'settings'].includes(activePage) && (
            <div className="flex items-center justify-center h-full">
              <p className="text-slate-400 text-lg capitalize">{activePage} page coming soon</p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
