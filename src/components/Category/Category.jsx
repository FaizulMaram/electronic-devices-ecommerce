import Image1 from "../../assets/hero/headphone.png";
import Image2 from "../../assets/hero/macbook.png";
import Image3 from "../../assets/hero/watch.png";
import Image4 from "../../assets/category/smartwatch2-removebg-preview.png";
import Image5 from "../../assets/category/earphone.png";
import Image6 from "../../assets/category/gaming.png";
import Image7 from "../../assets/category/speaker.png";
import Image8 from "../../assets/category/vr.png";
import { Button } from "../Shared/Button";

const Category = () => {
  return (
    <div className="py-8">
      <div className="space-y-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* First col */}
          <div className="relative flex items-end justify-start p-6 sm:p-8 bg-gradient-to-br from-black/90 to-black/70 text-white rounded-3xl overflow-hidden min-h-[260px] sm:min-h-[300px]">
            <div className="relative z-10">
              <p className="text-gray-400 text-sm sm:text-base mb-[2px]">
                Enjoy
              </p>
              <p className="font-semibold text-xl sm:text-2xl mb-[2px]">With</p>
              <p className="text-gray-400 text-3xl sm:text-5xl font-bold opacity-20 mb-3">
                Headphone
              </p>
              <Button text="Browse" />
            </div>
            <img
              src={Image5}
              alt="Headphone"
              className="absolute bottom-0 right-0 w-[200px] sm:w-[250px] lg:w-[300px] object-contain"
            />
          </div>

          {/* Second col */}
          <div className="relative flex items-end justify-start p-6 sm:p-8 bg-gradient-to-br from-brandYellow to-brandYellow/90 text-white rounded-3xl overflow-hidden min-h-[260px] sm:min-h-[300px]">
            <div className="relative z-10">
              <p className="text-gray-700 text-sm sm:text-base mb-[2px]">
                Enjoy
              </p>
              <p className="font-semibold text-xl sm:text-2xl mb-[2px]">With</p>
              <p className="text-gray-700 text-3xl sm:text-5xl font-bold opacity-20 mb-3">
                Gadget
              </p>
              <Button text="Browse" className="bg-white text-brandYellow!" />
            </div>
            <img
              src={Image3}
              alt="Gadget"
              className="absolute bottom-0 right-[-30px] sm:right-[-40px] w-[200px] sm:w-[280px] object-contain"
            />
          </div>

          {/* Third col */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-2 relative flex items-end justify-start p-6 sm:p-8 bg-gradient-to-br from-primary to-primary/90 text-white rounded-3xl overflow-hidden min-h-[260px] sm:min-h-[300px]">
            <div className="relative z-10">
              <p className="text-gray-300 text-sm sm:text-base mb-[2px]">
                Enjoy
              </p>
              <p className="font-semibold text-xl sm:text-2xl mb-[2px]">With</p>
              <p className="text-white text-3xl sm:text-5xl font-bold opacity-20 mb-3">
                Laptop
              </p>
              <Button text="Browse" className="bg-white text-primary!" />
            </div>
            <img
              src={Image2}
              alt="Laptop"
              className="absolute bottom-0 right-0 w-[220px] sm:w-[260px] lg:w-[300px] object-contain"
            />
          </div>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* First col */}
          <div className="col-span-1 sm:col-span-2 relative flex items-end justify-start p-6 sm:p-8 bg-gradient-to-br from-primary to-primary/90 text-white rounded-3xl overflow-hidden min-h-[260px] sm:min-h-[300px]">
            <div className="relative z-10">
              <p className="text-gray-300 text-sm sm:text-base mb-[2px]">
                Enjoy
              </p>
              <p className="font-semibold text-xl sm:text-2xl mb-[2px]">With</p>
              <p className="text-white text-3xl sm:text-5xl font-bold opacity-20 mb-3">
                Laptop
              </p>
              <Button text="Browse" className="bg-white text-primary!" />
            </div>
            <img
              src={Image8}
              alt="Laptop"
              className="absolute bottom-0 right-2 sm:right-4 w-[230px] sm:w-[280px] lg:w-[310px] object-contain"
            />
          </div>

          {/* Second col */}
          <div className="relative flex items-end justify-start p-6 sm:p-8 bg-gradient-to-br from-black/90 to-black/70 text-white rounded-3xl overflow-hidden min-h-[260px] sm:min-h-[300px]">
            <div className="relative z-10">
              <p className="text-gray-400 text-sm sm:text-base mb-[2px]">
                Enjoy
              </p>
              <p className="font-semibold text-xl sm:text-2xl mb-[2px]">With</p>
              <p className="text-gray-400 text-3xl sm:text-5xl font-bold opacity-20 mb-3">
                Headphone
              </p>
              <Button text="Browse" />
            </div>
            <img
              src={Image4}
              alt="Headphone"
              className="absolute bottom-0 right-0 w-[180px] sm:w-[200px] object-contain"
            />
          </div>

          {/* Third col */}
          <div className="relative flex items-end justify-start p-6 sm:p-8 bg-gradient-to-br from-black/90 to-black/70 text-white rounded-3xl overflow-hidden min-h-[260px] sm:min-h-[300px]">
            <div className="relative z-10">
              <p className="text-gray-400 text-sm sm:text-base mb-[2px]">
                Enjoy
              </p>
              <p className="font-semibold text-xl sm:text-2xl mb-[2px]">With</p>
              <p className="text-gray-400 text-3xl sm:text-5xl font-bold opacity-20 mb-3">
                Headphone
              </p>
              <Button text="Browse" />
            </div>
            <img
              src={Image1}
              alt="Headphone"
              className="absolute bottom-0 right-0 w-[180px] sm:w-[200px] object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
