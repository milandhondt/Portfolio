import Wish from './Wish';

const WishList = ({ wishes }) => {
  return (
    <div className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto flex flex-col gap-6">
      {wishes.map((w) => (
        <Wish
          key={w.id}
          name={w.name}
          url={w.url}
          img={w.img}
          description={w.description}
          price={w.price}
        />
      ))}
    </div>
  );
};

export default WishList;
