'use client'
import { useState } from 'react'
import useProducts from '../../store/useProducts'

export default function AdminPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts()
  const [form, setForm] = useState({ title: '', price: '', condition: '', brand: '', description: '', image: '' })
  const [editingId, setEditingId] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => setForm((prev) => ({ ...prev, image: reader.result }))
      reader.readAsDataURL(file)
    }
  }

  const resetForm = () => { setForm({ title: '', price: '', condition: '', brand: '', description: '', image: '' }); setEditingId(null) }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title || !form.price) return alert('Title and price required')
    if (editingId) {
      updateProduct(editingId, { id: editingId, name: form.title, price: parseFloat(form.price), condition: form.condition, brand: form.brand, description: form.description, image: form.image })
      alert('Product updated! ✅')
    } else {
      addProduct({ name: form.title, price: parseFloat(form.price), condition: form.condition, brand: form.brand, description: form.description, image: form.image })
      alert('Product added! ✅')
    }
    resetForm()
  }

  const handleEdit = (product) => {
    setForm({ title: product.name, price: product.price, condition: product.condition, brand: product.brand, description: product.description, image: product.image })
    setEditingId(product.id)
  }

  const handleDelete = (id) => { if (confirm('Delete this product?')) deleteProduct(id) }

  return (
    <div className="max-w-3xl mx-auto mt-8 p-6">
      <section>
        <h2 className="text-2xl font-semibold mb-4">{editingId ? 'Edit Product' : 'Add New Product'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="border p-2 w-full rounded" />
          <input name="price" value={form.price} onChange={handleChange} placeholder="Price" type="number" step="0.01" className="border p-2 w-full rounded" />
          <input name="condition" value={form.condition} onChange={handleChange} placeholder="Condition" className="border p-2 w-full rounded" />
          <input name="brand" value={form.brand} onChange={handleChange} placeholder="Brand (optional)" className="border p-2 w-full rounded" />
          <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="border p-2 w-full rounded h-24" />
          <input type="file" accept="image/*" onChange={handleFileChange} className="border p-2 w-full rounded" />
          {form.image && <img src={form.image} alt="preview" className="h-24 w-24 object-cover rounded mt-2" />}
          <div className="flex gap-2">
            <button type="submit" className="flex-1 bg-black text-white py-2 rounded-lg">{editingId ? 'Update Product' : 'Add Product'}</button>
            {editingId && (<button type="button" onClick={resetForm} className="py-2 px-3 border rounded-lg">Cancel</button>)}
          </div>
        </form>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold mb-3">Manage Products</h2>
        <div className="space-y-3">
          {products.length === 0 && <p className="text-slate-500">No products yet.</p>}
          {products.map((p) => (
            <div key={p.id} className="border p-3 rounded flex items-center justify-between gap-3">
              {p.image && <img src={p.image} alt={p.name} className="h-16 w-16 object-cover rounded" />}
              <div className="flex-1">
                <div className="font-medium">{p.name}</div>
                <div className="text-sm text-slate-600">${p.price.toFixed(2)} — {p.condition}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleEdit(p)} className="text-blue-600 text-sm">Edit</button>
                <button onClick={() => handleDelete(p.id)} className="text-red-600 text-sm">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
