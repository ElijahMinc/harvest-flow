import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const NotFoundPage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-primary mb-4 text-6xl font-bold">404</h1>
        <h2 className="mb-4 text-2xl font-semibold">Page Not Found</h2>
        <p>Sorry, the page you are looking for does not exist.</p>
        <Link
          href="/"
          className="bg-primary hover:bg-primary/80 mt-6 flex items-center justify-center rounded-md px-4 py-2 text-white transition-colors hover:underline"
        >
          <ArrowLeft className="mr-1" size={16} />
          Back to Dashboard
        </Link>
      </div>
    </div>
  )
}

export default NotFoundPage
