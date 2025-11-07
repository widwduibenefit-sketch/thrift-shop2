'use client'
import create from 'zustand'
import defaultProducts from '../lib/products.json'

const useProducts = create((set, get) => ({
  products: [...defaultProducts],
  addProduct: (product) => {
    const newProduct = { id: Date.now(), ...product }
    set({ products: [newProduct, ...get().products] })
  },
  updateProduct: (id, updated) => {
    set({ products: get().products.map((p) => (p.id === id ? { ...p, ...updated } : p)) })
  },
  deleteProduct: (id) => {
    set({ products: get().products.filter((p) => p.id !== id) })
  }
}))

export default useProducts
