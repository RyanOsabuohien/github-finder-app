import { FaEye, FaStar, FaInfo, FaLink, FaUtensils } from 'react-icons/fa';
import PropTypes from 'prop-types';

function RepoItem({ repo }) {
  const { name, description, html_url, forks, open_issues, watchers_count, stargazers_count } = repo;

  return (
    <div className="mb-2 rounded-md bg-gray-800 hover:bg-gray-900 transition-colors duration-200 shadow-md">
      <div className="p-4">
        {/* Repo Name */}
        <h3 className="mb-2 text-xl font-semibold">
          <a
            href={html_url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center hover:underline"
          >
            <FaLink className="inline mr-1" />
            {name}
          </a>
        </h3>

        {/* Description */}
        {description && <p className="mb-3">{description}</p>}

        {/* Stats Badges */}
        <div className="flex flex-wrap gap-2">
          <span className="badge badge-info flex items-center">
            <FaEye className="mr-1" />
            {watchers_count}
          </span>
          <span className="badge badge-success flex items-center">
            <FaStar className="mr-1" />
            {stargazers_count}
          </span>
          <span className="badge badge-error flex items-center">
            <FaInfo className="mr-1" />
            {open_issues}
          </span>
          <span className="badge badge-warning flex items-center">
            <FaUtensils className="mr-1" />
            {forks}
          </span>
        </div>
      </div>
    </div>
  );
}

RepoItem.propTypes = {
  repo: PropTypes.object.isRequired,
};

export default RepoItem;
