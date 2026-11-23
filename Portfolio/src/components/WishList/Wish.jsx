import CustomButton from '../General Components/CustomButton';

const Wish = ({ name, url, img, description, price }) => {
  return (
    <article className={[
      'bg-[#F2F2F2] rounded-2xl p-5 md:p-6 flex flex-col md:flex-row',
      'items-start md:items-center gap-4 md:gap-6 w-full',
      'md:justify-between shadow-lg',
    ].join(' ')}>
      <div className={[
        'flex flex-col md:flex-row items-start md:items-center',
        'gap-4 md:gap-6 flex-1 w-full',
      ].join(' ')}>
        <img
          src={img.replace(/^\.\//, '/')}
          alt={`Foto van ${name}`}
          loading="lazy"
          className={[
            'w-36 h-36 md:w-48 md:h-48 rounded-xl object-contain',
            'bg-white shadow-md flex-shrink-0 mx-auto md:mx-0',
          ].join(' ')}
        />

        <div className="flex-1 w-full">
          <h3 className="text-lg md:text-xl font-semibold text-[#333333] text-center md:text-left">
            {name}
          </h3>
          <p className="text-sm md:text-base text-gray-700 mt-1 text-center md:text-left">
            {description}
          </p>
          <div className="mt-2 text-center md:text-left">
            <span className="text-lg font-bold text-[#5F0077]">
              {price ? `€${price.toFixed(2).replace('.', ',')}` : 'Prijs onbekend'}
            </span>
          </div>
        </div>
      </div>
      <div className="w-full md:w-auto flex justify-center md:justify-end mt-3 md:mt-0">
        {url ? (
          <CustomButton
            to={url}
            text={'Bekijk dit product/artikel'}
            className="w-full md:w-auto"
          />
        ) : (
          <span className={[
            'mt-6 px-6 py-2 rounded-full shadow-md bg-gray-500',
            'text-white text-xl inline-block w-full md:w-auto',
            'text-center cursor-not-allowed',
          ].join(' ')}>
            Geen link beschikbaar
          </span>
        )}
      </div>
    </article>
  );
};

export default Wish;
