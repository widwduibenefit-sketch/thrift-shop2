'use client'
import Link from 'next/link'
import useCart from '../store/useCart'
import CartDrawer from './CartDrawer'
import { useState } from 'react'

export default function Navbar() {
  const count = useCart((s) => s.totalItems)
  const [open, setOpen] = useState(false)

  return (
    <nav className="w-full bg-white border-b">
      <div className="container mx-auto flex items-center justify-between py-4 px-2">
        <Link href="/"><a className="text-lg font-semibold">Minimal Thrift</a></Link>
        <div className="flex items-center gap-4">
          <button onClick={() => setOpen(true)} className="relative">
            <span className="sr-only">Open cart</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="10" cy="20" r="1" fill="currentColor" />
              <circle cx="18" cy="20" r="1" fill="currentColor" />
            </svg>
            {count > 0 && <span className="absolute -top-2 -right-2 bg-black text-white rounded-full text-xs px-1">{count}</span>}
          </button>
        </div>
      </div>
      <CartDrawer open={open} setOpen={setOpen} />
    </nav>
