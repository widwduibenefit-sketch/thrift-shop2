'use client'
import create from 'zustand'

const useCart = create((set, get) => ({
  items: [],
  add: (product) => {
    const items = get().items.slice()
    const idx = items.findIndex((i) => i.id === product.id)
    if (idx >= 0) {
      items[idx].qty += 1
    } else {
      items.push({ ...product, qty: 1 })
    }
    set({ items })
  },
  remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
  clear: () => set({ items: [] }),
  get total() {
    return get().items.reduce((acc, i) => acc + i.price * i.qty, 0)
  },
  get totalItems() {
    return get().items.reduce((acc, i) => acc + i.qty, 0)
  }
}))

export default useCart
