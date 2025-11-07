'use client'
import Link from 'next/link'
import ProductCard from '../components/ProductCard'
import useProducts from '../store/useProducts'
import Navbar from '../components/Navbar'

export default function Home() {
  const products = useProducts((s) => s.products)

  return (
    <div>
      <Navbar />
      <main className="container p-6">
        <header className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-semibold">Minimal Thrift</h1>
            <p className="text-slate-600 mt-1">Curated secondhand finds — clean & simple</p>
          </div>
          <Link href="/admin" className="text-sm text-slate-600 hover:text-black underline">Admin</Link>
        </header>

        <section>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <Link key={p.id} href={`/product/${p.id}`}>
                <ProductCard product={p} />
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
