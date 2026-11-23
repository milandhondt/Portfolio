import { Link } from 'react-router-dom';
import CustomCVButton from './CustomCVButton';

const downloadCV = () => {
  const link = document.createElement('a');
  link.href = '/CV_Dhondt_Milan.pdf';
  link.download = 'CV_Dhondt_Milan.pdf';
  link.click();
};

const CustomButton = ({ to, text, isCVButton, className = '' }) => {
  if (isCVButton) {
    return <CustomCVButton onClick={downloadCV} />;
  }

  const baseClasses = [
    'mt-6 cursor-pointer bg-[#5F0077] text-white hover:bg-[#7A1499]',
    'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#5F0077]/30',
    'transition-colors px-6 py-3 rounded-full shadow-md',
    'flex items-center justify-center gap-2 text-lg md:text-xl inline-flex',
  ].join(' ');

  const isExternal = /^https?:\/\//i.test(to);

  if (isExternal) {
    return (
      <a
        href={to}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClasses} ${className}`.trim()}
      >
        {text}
      </a>
    );
  }

  return (
    <Link to={to} className={`${baseClasses} ${className}`.trim()}>
      {text}
    </Link>
  );
};

export default CustomButton;
