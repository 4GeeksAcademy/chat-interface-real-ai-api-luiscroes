import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Habla con la Máquina',
  description: 'Un espacio sencillo para conversar, explorar ideas y seguir el uso de tokens.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  )
}
