import Navbar from './components/Navbar'
import StatCard from './components/StatCard'
import ProductCard from './components/ProductCard'
import { products } from './data/products'

const LOW_STOCK_THRESHOLD = 5

function App() {
  const totalProducts = products.length

  const lowStockCount = products.filter(
    (p) => p.stock > 0 && p.stock <= LOW_STOCK_THRESHOLD
  ).length
  const categoryCount = products.reduce<string[]>(
    (acc, product) => (acc.includes(product.category) ? acc : [...acc, product.category]),
  []
).length

return(
  <div className="min-h-screen bg-slate-100">
    <Navbar />


    <main className="mx-auto max-w-7xl px-4 py-8">
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard title=" Total number of items " value={totalProducts} color="blue" />
        <StatCard title="Low Stock" value={lowStockCount} color="amber"/>
        <StatCard title="All Categories" value={categoryCount} color="emerald" />
      </section>

      <h2 className="mt-10 mb-4 text-2xl font-bold text-slate-800"> All Products</h2>

      <section className="grid gird-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product}/>
        ))}
      </section>
    </main>
  </div>
  )
}

export default App