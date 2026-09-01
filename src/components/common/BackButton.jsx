import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';

const BackButton = ({ label = 'Go Back', to, fallbackTo = '/', showHome = true, className = '' }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (to) {
      navigate(to);
    } else if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(fallbackTo);
    }
  };

  return (
    <div className={`flex items-center gap-2 mb-6 ${className}`}>
      <button
        onClick={handleBack}
        type="button"
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border border-orange-200/80 dark:border-gray-700 hover:border-devotional-saffron hover:text-devotional-saffron hover:bg-orange-50/50 dark:hover:bg-gray-700 text-xs font-semibold shadow-xs transition-all active:scale-95 cursor-pointer"
        aria-label="Go back to previous page"
      >
        <ArrowLeft className="w-4 h-4 text-devotional-saffron" />
        <span>{label}</span>
      </button>

      {showHome && (
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:text-devotional-saffron hover:border-devotional-saffron text-xs font-medium transition-all"
          title="Return to Homepage"
        >
          <Home className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Home</span>
        </Link>
      )}
    </div>
  );
};

export default BackButton;
