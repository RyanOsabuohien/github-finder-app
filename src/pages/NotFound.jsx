import { FaHome } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center text-center min-h-[80vh] bg-base-100 text-base-content">
      <div className="max-w-lg">
        <h1 className="text-8xl font-bold mb-8">Oops!</h1>
        <p className="text-5xl mb-8">404 - Page Not Found!</p>
        <Link
          to="/"
          className="inline-flex items-center px-6 py-3 text-lg font-semibold rounded-lg bg-accent text-white hover:bg-blue-500 transition-colors duration-200"
        >
          <FaHome className="mr-2" /> Back To Home
        </Link>
      </div>
    </div>
  )
}

export default NotFound
