import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const BackButton = ({ label = 'Go Back', to, fallbackTo = '/', className = '' }) => {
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
    <div className={`flex items-center gap-2 mb-4 ${className}`}>
      <button
        onClick={handleBack}
        type="button"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-devotional-saffron dark:text-gray-400 dark:hover:text-amber-400 transition-colors cursor-pointer"
        aria-label="Go back to previous page"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{label}</span>
      </button>
    </div>
  );
};

export default BackButton;
