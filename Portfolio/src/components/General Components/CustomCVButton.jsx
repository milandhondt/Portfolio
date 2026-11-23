const CustomCVButton = ({ onClick }) => {
  return (
    <div className="flex justify-center items-center">
      <button
        onClick={onClick}
        className={[
          'mt-6 text-lg md:text-xl px-8 py-3 cursor-pointer bg-[#5F0077]',
          'text-white hover:bg-[#7A1499] focus-visible:outline-none',
          'focus-visible:ring-4 focus-visible:ring-[#5F0077]/30 transition-colors',
          'rounded-full shadow-md flex items-center justify-center gap-2',
        ].join(' ')}
      >
        Download mijn CV
      </button>
    </div>
  );
};

export default CustomCVButton;