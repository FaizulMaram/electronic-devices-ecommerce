import Image4 from "../../assets/category/smartwatch2-removebg-preview.png";
import { Button } from "../Shared/Button";

const BannerWinter = () => {
  const bannerData = {
    discount: "30% Off",
    title: "Fine Smile",
    date: "10 JAN to 28 JAN",
    image: Image4,
    title2: "Air Solo Bass",
    title3: "Winter Sale",
    title4:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ",
  };
  return (
    <div className="min-h-[550px] flex justify-center items-center py-12 ">
      <div className="">
        <div className="grid grid-cols-1 bg-brandGreen text-white md:grid-cols-3 gap-6 items-center rounded-3xl">
          {/* Col 1 */}
          <div className="p-6 sm:p-8">
            <p className="text-sm">{bannerData.discount}</p>
            <h1 className="uppercase text-4xl lg:text-7xl font-bold">
              {bannerData.title}
            </h1>
            <p className="text-sm">{bannerData.date}</p>
          </div>
          {/* Col 2 */}
          <div className="h-full flex justify-center items-center">
            <img
              src={bannerData.image}
              className="scale-125 w-[250px] drop-shadow-2xl"
            />
          </div>
          {/* Col 3 */}
          <div className="flex flex-col justify-center gap-4 p-6 sm:p-8">
            <p>{bannerData.title2}</p>
            <p className="text-3xl sm:text-5xl font-bold">
              {bannerData.title3}
            </p>
            <p className="tracking-wide text-sm ">{bannerData.title4}</p>
            <div className="">
              <Button
                text="Shop Now"
                className="border border-white bg-brandGreen!"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BannerWinter;
