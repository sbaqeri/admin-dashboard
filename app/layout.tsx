import './globals.css'
import Sidebar from './components/Sidebar'

export const metadata = {
  title: 'Admin Dashboard',
  description: 'Next.js Admin Dashboard Example',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 flex">
        <Sidebar />
        <div className="flex-1 p-6">{children}</div>
      </body>
    </html>
  )
}