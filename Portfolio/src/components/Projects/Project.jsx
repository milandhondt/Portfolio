import CustomButton from '../General Components/CustomButton';

const Project = ({ titel, beschrijving, foto, link, code }) => {
  return (
    <article className="bg-[#F2F2F2] rounded-2xl p-5 sm:p-6 w-full max-w-lg flex flex-col items-center shadow-lg">
      <h2 className="text-2xl sm:text-3xl font-bold text-center">{titel}</h2>

      <p className="text-base sm:text-lg my-5 text-center leading-relaxed">
        {beschrijving}
      </p>

      <div className="mt-auto w-full aspect-[16/10] overflow-hidden rounded-xl border border-gray-300 bg-white">
        <img
          src={foto}
          alt={`Screenshot van ${titel}`}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </div>

      <div className={[
        'w-full mt-2 flex flex-col sm:flex-row sm:flex-wrap',
        'justify-center items-stretch sm:items-center gap-3',
      ].join(' ')}>
        {link ? (
          <CustomButton text="Bezoek de site" isCVButton={false} to={link} />
        ) : null}

        {code ? (
          <CustomButton text="Bekijk de code" isCVButton={false} to={code} />
        ) : (
          <p className="mt-6 px-4 py-3 text-center text-lg text-gray-600">De code is niet openbaar</p>
        )}
      </div>
    </article>
  );
};

export default Project;
