import WishList from '../components/WishList/WishList';
import wishes from '../api/wishes.json';
import Title from '../components/General Components/Title';
import Spacer from '../components/Spacer';

const WishListPage = () => {
  return (
    <div className="bg-[#333333]">
      <Title pos={'C'} white={true} text={'Mijn verlanglijstje'} />
      <section
        aria-labelledby="general-interests-title"
        className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto mt-10"
      >
        <h2
          id="general-interests-title"
          className="text-2xl sm:text-3xl font-bold text-[#F2F2F2] text-center mb-5"
        >
          Algemene interesses
        </h2>
        <ul className="flex flex-wrap justify-center gap-3">
          {['Harry Potter', 'Marvel', 'Hunger Games', 'Percy Jackson', 'LEGO'].map((interest) => (
            <li
              key={interest}
              className="bg-[#F2F2F2] text-[#333333] rounded-full px-5 py-3 font-semibold shadow-md"
            >
              {interest}
            </li>
          ))}
        </ul>
      </section>
      <Spacer black={true} />
      <WishList wishes={wishes} />
      <Spacer black={true} />
    </div>
  );
};

export default WishListPage;
