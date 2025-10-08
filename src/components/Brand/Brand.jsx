import Brand1 from "../../assets/brand/br-1.png";
import Brand2 from "../../assets/brand/br-2.png";
import Brand3 from "../../assets/brand/br-3.png";
import Brand4 from "../../assets/brand/br-4.png";
import Brand5 from "../../assets/brand/br-5.png";

const Brand = () => {
  const brandpics = [Brand1, Brand2, Brand3, Brand4, Brand5];
  return (
    <div className="py-8 mt-24 md:block bg-gray-200 dark:bg-white/10">
      <div className="grid grid-cols-5 gap-3 place-items-center opacity-50 ">
        {brandpics.map((image) => (
          <img src={image} className="w-[80px] dark:invert" />
        ))}
      </div>
    </div>
  );
};

export default Brand;
