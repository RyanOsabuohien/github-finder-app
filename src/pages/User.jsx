import { FaCodepen, FaStore, FaUserFriends, FaUsers } from 'react-icons/fa';
import { Link, useParams } from 'react-router-dom';
import Spinner from '../components/layout/Spinner';
import RepoList from '../components/repos/RepoList';
import { useEffect, useContext } from 'react';
import GithubContext from '../context/github/GithubContext';
import { getUserAndRepos } from '../context/github/GithubActions';

function User() {
  const { user, loading, repos, dispatch } = useContext(GithubContext);
  const params = useParams();

  useEffect(() => {
    dispatch({ type: 'SET_LOADING' });
    const getUserData = async () => {

      const userData = await getUserAndRepos(params.login);
      dispatch({ type: 'GET_USER_AND_REPOS', payload: userData });
    };

    getUserData();
  }, [dispatch, params.login]);

  if (loading) {
    return <Spinner />;
  }

  const {
    name,
    type,
    avatar_url,
    location,
    bio,
    blog,
    twitter_username,
    login,
    html_url,
    followers,
    following,
    public_repos,
    public_gists,
    hireable,
  } = user;

  return (
    <div className="w-full mx-auto lg:w-10/12">
      {/* Back Button */}
      <div className="mb-4">
        <Link to="/" className="btn btn-ghost">
          Back To Search
        </Link>
      </div>

      {/* Top Section: Avatar + Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Avatar Card */}
        <div className="mb-6 lg:mb-0">
          <div className="relative rounded-lg overflow-hidden shadow-xl h-80 w-full">
            <img
              src={avatar_url}
              alt={name}
              className="object-cover w-full h-full"
            />
            <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-50 text-white p-4">
              <h2 className="text-xl font-bold mb-0">{name}</h2>
              <p className="text-sm">@{login}</p>
            </div>
          </div>
        </div>

        {/* User Info */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div>
            <h1 className="text-3xl font-bold flex flex-wrap items-center gap-2">
              {name}
              <span className="badge badge-success">{type}</span>
              {hireable && <span className="badge badge-info">Hireable</span>}
            </h1>
            {bio && <p className="mt-2">{bio}</p>}
            <div className="mt-4">
              <a
                href={html_url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                Visit Github Profile
              </a>
            </div>
          </div>

          {/* Location / Website / Twitter */}
          <div className="w-full rounded-lg shadow-md bg-base-200 p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            {location && (
              <div>
                <div className="text-md font-semibold">Location</div>
                <div className="text-lg">{location}</div>
              </div>
            )}
            {blog && (
              <div>
                <div className="text-md font-semibold">Website</div>
                <div className="text-lg">
                  <a
                    href={blog.startsWith('http') ? blog : `https://${blog}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    {blog}
                  </a>
                </div>
              </div>
            )}
            {twitter_username && (
              <div>
                <div className="text-md font-semibold">Twitter</div>
                <div className="text-lg">
                  <a
                    href={`https://twitter.com/${twitter_username}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    @{twitter_username}
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="w-full py-5 rounded-lg shadow-md bg-base-200 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="flex items-center gap-4 p-4 bg-base-100 rounded-lg shadow">
          <FaUsers className="text-secondary text-3xl md:text-5xl" />
          <div>
            <div className="text-md font-semibold">Followers</div>
            <div className="text-3xl md:text-4xl">{followers}</div>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 bg-base-100 rounded-lg shadow">
          <FaUserFriends className="text-secondary text-3xl md:text-5xl" />
          <div>
            <div className="text-md font-semibold">Following</div>
            <div className="text-3xl md:text-4xl">{following}</div>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 bg-base-100 rounded-lg shadow">
          <FaCodepen className="text-secondary text-3xl md:text-5xl" />
          <div>
            <div className="text-md font-semibold">Public Repos</div>
            <div className="text-3xl md:text-4xl">{public_repos}</div>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 bg-base-100 rounded-lg shadow">
          <FaStore className="text-secondary text-3xl md:text-5xl" />
          <div>
            <div className="text-md font-semibold">Public Gists</div>
            <div className="text-3xl md:text-4xl">{public_gists}</div>
          </div>
        </div>
      </div>

      <RepoList repos={repos} />
    </div>
  );
}

export default User;
