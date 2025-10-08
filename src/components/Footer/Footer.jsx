import { FaLocationArrow } from "react-icons/fa";
import { FaMobileAlt } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const Footerlinks = [
    {
      title: "Home",
      link: "/#home",
    },
    {
      title: "About",
      link: "/#about",
    },
    {
      title: "Contact",
      link: "/#contact",
    },
    {
      title: "Blog",
      link: "/#blog",
    },
  ];
  return (
    <div>
      <div className="">
        <div className="grid md:grid-cols-3 pt-5">
          {/* Company details */}
          <div className="py-8 px-4">
            <a
              href="#"
              className="text-primary cursor-pointer tracking-wider text-2xl sm:text-3xl"
            >
              ESHOP
            </a>
            <p className="text-gray-600 lg:pr-24 pt-3">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Illo
              dolor quod accusantium reiciendis esse, et quidem doloremque.
            </p>
            <p className="text-gray-500 mt-4">
              Made with 💖 by the Coding Jouney
            </p>
            <a
              href="https://www.youtube.com"
              target="blank"
              className="text-white bg-primary/90  cursor-pointer text-sm mt-4 px-4 py-2 rounded-full inline-block"
            >
              Visit our Youtube Channel
            </a>
          </div>
          {/* Footer Links */}
          <div className="col-span-2 grid grid-cols-2 sm:grid-cols-3 sm:text-sm md:text-lg md:pl-10">
            <div className="py-8 px-4">
              <h1 className="text-xl font-bold sm:text-left mb-3">
                Important Links
              </h1>
              <ul className="space-y-3">
                {Footerlinks.map((data, index) => (
                  <li key={index}>
                    <a
                      href={data.link}
                      className="text-gray-600 hover:text-black duration-300"
                    >
                      {data.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            {/* Second Links */}
            <div className="py-8 px-4">
              <h1 className="text-xl font-bold sm:text-left mb-3">
                Quick Links
              </h1>
              <ul className="space-y-3">
                {Footerlinks.map((data, index) => (
                  <li key={index}>
                    <a
                      href={data.link}
                      className="text-gray-600 hover:text-black duration-300"
                    >
                      {data.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            {/* Company Address */}
            <div className="py-8 px-4 col-span-2 sm:col-auto">
              <div>
                <h1 className="text-xl font-bold sm:text-left mb-3">
                  Important Links
                </h1>
                <div className="flex items-center gap-3">
                  <FaLocationArrow />
                  <p>Lahore, Pakistan</p>
                </div>
                <div className="flex items-center gap-3 mt-6">
                  <FaMobileAlt />
                  <p>+92 123 456 789</p>
                </div>
                {/* Social Linkns */}
                <div className="flex gap-4 mt-9">
                  <a href="">
                    <FaInstagram className="text-3xl hover:text-primary" />
                  </a>
                  <a href="">
                    <FaFacebook className="text-3xl hover:text-blue-500" />
                  </a>
                  <a href="">
                    <FaLinkedin className="text-3xl hover:text-blue-700" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
