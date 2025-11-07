'use client'
import { notFound } from 'next/navigation'
import useProducts from '../../../store/useProducts'
import useCart from '../../../store/useCart'

export default function ProductPage({ params }) {
  const id = Number(params.id)
  const products = useProducts((s) => s.products)
  const product = products.find((p) => p.id === id)
  const add = useCart((s) => s.add)

  if (!product) return notFound()

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <img src={product.image || '/placeholder.jpg'} alt={product.name} className="w-full h-96 object-cover rounded-lg shadow-sm" />
        </div>
        <div>
          <h2 className="text-2xl font-semibold">{product.name}</h2>
          <p className="text-slate-600 mt-2">{product.condition || 'Good'}</p>
          <p className="text-2xl font-bold mt-4">${product.price.toFixed(2)}</p>
          <p className="mt-4 text-slate-700">{product.description || 'No description.'}</p>

          <div className="mt-6">
            <button onClick={() => add(product)} className="px-5 py-2 bg-black text-white rounded-lg">Add to cart</button>
          </div>
        </div>
      </div>
    </div>
  )
}
