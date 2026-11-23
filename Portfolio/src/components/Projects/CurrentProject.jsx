const CurrentProject = ({ title, text }) => {
  return (
    <section className="bg-[#333333] px-6 sm:px-8 lg:px-16 py-12 sm:py-16 text-center text-white">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
          Huidig project
        </h1>
        <p className="text-lg sm:text-xl lg:text-2xl leading-relaxed">
          Momenteel werk ik aan <strong>{title}</strong>. {text}
        </p>
      </div>
    </section>
  );
};

export default CurrentProject;