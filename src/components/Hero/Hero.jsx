import Slider from "react-slick";
import Image1 from "../../assets/hero/headphone.png";
import Image2 from "../../assets/hero/macbook.png";
import Image3 from "../../assets/hero/watch.png";
import { Button } from "../Shared/Button";

const Hero = () => {
  var settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 800,
    slidesToScroll: 1,
    // autoplay
    slidesToShow: 1,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pauseOnFocus: true,
  };

  var heroData = [
    {
      id: 1,
      img: Image1,
      subheading: "Beats solo",
      title: "Wireless",
      subtitle: "Headphone",
      description:
        "Use the justify-evenly utility to justify items along the container's main axis such that there is an equal amount of space around each item, but also accounting for the doubling of space you would normally see between each item when using justify-around",
    },
    {
      id: 2,
      img: Image2,
      subheading: "Beats solo",
      title: "Branded",
      subtitle: "Laptops",
      description:
        "Use the justify-evenly utility to justify items along the container's main axis such that there is an equal amount of space around each item, but also accounting for the doubling of space you would normally see between each item when using justify-around",
    },
    {
      id: 3,
      img: Image3,
      subheading: "Beats solo",
      title: "Wireless",
      subtitle: "Virtual",
      description:
        "Use the justify-evenly utility to justify items along the container's main axis such that there is an equal amount of space around each item, but also accounting for the doubling of space you would normally see between each item when using justify-around",
    },
  ];
  return (
    <div className="mt-5">
      <div className="bg-gray-200 overflow-hidden rounded-3xl min-h-[500px] sm:min-h-[200px] lg:min-h-[420px]">
        {/* Hero Section */}
        <div className="pb-8 sm:pb-0">
          <Slider {...settings}>
            {heroData.map((data, index) => (
              <div key={index}>
                <div className="grid grid-cols-1 sm:grid-cols-2 items-center">
                  {/* Image (keeps size responsive) */}
                  <div className="order-1 sm:order-2 flex justify-center items-center p-6 sm:p-10">
                    <img
                      src={data.img}
                      alt={data.title}
                      className="w-[220px] sm:w-[360px] md:w-[460px] lg:w-[520px] object-contain"
                    />
                  </div>

                  {/* Text (responsive fonts + clamp) */}
                  <div className="order-2 sm:order-1 p-6 sm:p-10 text-center sm:text-left max-w-xl sm:max-w-2xl mx-auto sm:mx-0 font-display">
                    {/* Subheading (small, readable on mobile) */}
                    <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-2">
                      {data.subheading}
                    </p>

                    {/* Title (scales up with breakpoints) */}
                    <h2 className="font-semibold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-black leading-tight mb-2">
                      {data.title}
                    </h2>

                    {/* Huge decorative subtitle — uses clamp() so it grows/shrinks smoothly */}
                    <h1
                      className="font-extrabold uppercase text-[clamp(2.25rem,7.5vw,6.5rem)] leading-[0.9] tracking-tight text-white drop-shadow-lg mb-4"
                      style={{ lineHeight: 0.95 }}
                    >
                      {data.subtitle}
                    </h1>

                    <div>
                      <Button text="Shop by Category" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Hero;
