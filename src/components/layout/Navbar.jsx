import { FaGithub } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'

function Navbar({ title }) {
  return (
    <nav className="bg-neutral text-neutral-content shadow-lg mb-12">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FaGithub className="text-3xl text-accent" />
          <Link to="/" className="text-lg font-bold align-middle text-neutral-content">
            {title}
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="hover:text-accent transition-colors duration-200"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="hover:text-accent transition-colors duration-200"
          >
            About
          </Link>
        </div>
      </div>
    </nav>
  )
}

Navbar.defaultProps = {
  title: 'GitHub Finder',
}

Navbar.propTypes = {
  title: PropTypes.string,
}

export default Navbar
