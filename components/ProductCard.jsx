'use client'
export default function ProductCard({ product }) {
  return (
    <article className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-150">
      <div className="h-56 bg-gray-100">
        <img src={product.image || '/placeholder.jpg'} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className="font-medium">{product.name}</h3>
        <p className="text-slate-600 text-sm mt-1">{product.brand || 'Vintage'}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-bold">${product.price.toFixed(2)}</span>
        </div>
      </div>
    </article>
  )
}
