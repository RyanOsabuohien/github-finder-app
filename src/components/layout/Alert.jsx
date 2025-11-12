import { useContext } from "react";
import AlertContext from "../../context/alert/AlertContext";

function Alert() {
  const { alert } = useContext(AlertContext);

  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 gap-8 mb-4 transition-all duration-300 ${
        alert ? "opacity-100 visible" : "opacity-0 invisible"
      }`}
    >
      <div className="flex items-center p-4 rounded-lg bg-red-100 border border-red-400 text-red-700 shadow-md">
        <svg
          fill="none"
          viewBox="0 0 24 24"
          className="w-6 h-6 stroke-current mr-3 text-red-700"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
          ></path>
        </svg>
        <strong>{alert?.msg}</strong>
      </div>
    </div>
  );
}

export default Alert;
