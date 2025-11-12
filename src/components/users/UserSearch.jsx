import { useState, useContext } from "react"
import GithubContext from "../../context/github/GithubContext"
import AlertContext from "../../context/alert/AlertContext"
import { searchUsers } from "../../context/github/GithubActions"

function UserSearch() {
  const [text, setText] = useState("")

  const {users, dispatch} = useContext(GithubContext)

  const { setAlert } = useContext(AlertContext)

  const handleChange = (e) => setText(e.target.value)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if(text === "") {
      setAlert("Please enter something", 'error')
    } else {
      dispatch({type: 'SET_LOADING' })
      const users = await searchUsers(text)
      dispatch({type: 'GET_USERS', payload: users})

      setText("")
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
      {/* Search Form */}
      <div>
        <form onSubmit={handleSubmit}>
          <div className="relative flex items-center">
            <input
              type="text"
              placeholder="Search"
              className="w-full text-black bg-gray-200 dark:bg-gray-700 dark:text-white rounded-lg px-4 py-3 pr-36 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              value={text}
              onChange={handleChange}
            />
            <button
              type="submit"
              className="absolute top-0 right-0 h-full w-32 bg-blue-600 text-white font-semibold rounded-r-lg hover:bg-blue-700 transition"
            >
              Go
            </button>
          </div>
        </form>
      </div>

      {users.length > 0 && (
      <div className="flex justify-center md:justify-start">
        <button
          onClick={() => dispatch({type: 'CLEAR_USERS' })}
          type="button"
          className="w-full md:w-auto px-8 py-3 border border-gray-400 text-gray-700 dark:text-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          Clear
        </button>
      </div>
      ) }
    </div>
  )
}

export default UserSearch
