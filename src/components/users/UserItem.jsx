import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'

function UserItem({ user: { login, avatar_url } }) {
  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-4 flex items-center space-x-4 transition-transform hover:scale-[1.02]">
      {/* Avatar */}
      <div className="flex-shrink-0">
        <img
          src={avatar_url}
          alt={`${login}'s avatar`}
          className="w-14 h-14 rounded-full shadow object-cover"
        />
      </div>

      {/* User Info */}
      <div className="flex flex-col">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
          {login}
        </h2>
        <Link
          to={`/user/${login}`}
          className="text-sm text-gray-500 hover:text-blue-500 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
        >
          Visit Profile
        </Link>
      </div>
    </div>
  )
}

UserItem.propTypes = {
  user: PropTypes.object.isRequired,
}

export default UserItem
