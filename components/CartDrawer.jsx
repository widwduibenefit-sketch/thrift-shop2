'use client'
import useCart from '../store/useCart'

export default function CartDrawer({ open, setOpen }) {
  const items = useCart((s) => s.items)
  const total = useCart((s) => s.total)
  const remove = useCart((s) => s.remove)
  const clear = useCart((s) => s.clear)

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="w-full md:w-96 bg-white shadow-xl p-6 overflow-auto">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Your cart</h3>
          <button onClick={() => setOpen(false)} className="text-slate-500">Close</button>
        </div>

        <div className="mt-4">
          {items.length === 0 && <p className="text-slate-600">Cart is empty</p>}
          {items.map((it) => (
            <div key={it.id} className="flex items-center justify-between py-3 border-b">
              <div>
                <div className="font-medium">{it.name}</div>
                <div className="text-sm text-slate-600">qty: {it.qty}</div>
              </div>
              <div className="text-right">
                <div className="font-semibold">${(it.price * it.qty).toFixed(2)}</div>
                <button className="text-sm text-red-500 mt-2" onClick={() => remove(it.id)}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between">
            <div className="text-slate-600">Total</div>
            <div className="font-bold">${total.toFixed(2)}</div>
          </div>

          <div className="mt-4 flex gap-2">
            <button onClick={() => alert('Mock checkout — integrate Stripe later')} className="flex-1 py-2 rounded-lg bg-black text-white">Checkout</button>
            <button onClick={() => clear()} className="py-2 px-3 rounded-lg border">Clear</button>
          </div>
        </div>
      </div>
      <div className="flex-1" onClick={() => setOpen(false)} />
    </div>
  )
}
