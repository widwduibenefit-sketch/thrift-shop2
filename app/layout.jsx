import './globals.css'

export const metadata = {
  title: 'Thrift Shop',
  description: 'Minimal thrift shopping site'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-900">
        {children}
      </body>
    </html>
  )
}
