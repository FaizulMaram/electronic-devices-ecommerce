import { FiSearch } from "react-icons/fi";
import { IoCartSharp } from "react-icons/io5";
import { MdOutlineLightMode } from "react-icons/md";
import { IoMdArrowDropdown } from "react-icons/io";

const Navbar = () => {
  const menuLinks = [
    { id: 1, name: "Home", link: "/#" },
    { id: 2, name: "Shop", link: "/#shop" },
    { id: 3, name: "About", link: "/#about" },
    { id: 4, name: "Blogs", link: "/#blog" },
  ];
  const dropdownLinks = [
    { id: 1, name: "Best Selling", link: "/#" },
    { id: 2, name: "Top Rated", link: "/#" },
    { id: 3, name: "Trending", link: "/#" },
  ];
  return (
    <div>
      <div>
        <div className="">
          {/* Logo and Links */}
          <div className="flex items-center justify-evenly font-semibold">
            <a
              href="#"
              className="text-primary cursor-pointer tracking-wider text-2xl sm:text-3xl"
            >
              ESHOP
            </a>
            {/* Menu Items */}
            <div className="text-xs text-black tracking-normal hidden lg:block">
              {/* Links */}
              <ul className="flex items-center gap-4 ">
                {menuLinks.map((links, index) => (
                  <li key={index}>
                    <a
                      href={links.link}
                      className="inline-block text-gray-500 hover:text-black"
                    >
                      {links.name}
                    </a>
                  </li>
                ))}
                {/* Dropdown */}
                <li className="relative cursor-pointer group">
                  <a
                    href="#"
                    className="flex items-center gap-[3px] font-semibold text-gray-500 hover:text-black"
                  >
                    Quick
                    <span>
                      <IoMdArrowDropdown className="group-hover:rotate-180 duration-400" />
                    </span>
                  </a>
                  {/* Dropdown Links */}
                  <div className="absolute z-[9999] hidden group-hover:block w-[100px] mt-2 rounded-md bg-gray-100 p-2">
                    <ul className="space-y-3">
                      {dropdownLinks.map((data, index) => (
                        <li key={index}>
                          <a
                            href={data}
                            className="text-gray-500  hover:text-black"
                          >
                            {data.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              </ul>
            </div>
            {/* Navbar Right */}
            <div className="">
              {/* Search Section */}
              <div className="relative flex justify-end">
                <input
                  type="text"
                  placeholder="Search"
                  className="border px-2 text-xs rounded-2xl py-1"
                />
                <FiSearch className="absolute text-xl text-gray-6 00 mr-2 mt-0.5" />
              </div>
              {/* Dark Mode Section */}
            </div>
            {/* Order Cart */}
            <div className="hidden lg:space-x-7 text-xl lg:flex items-center justify-center">
              <button className="cursor-pointer hover:text-primary">
                <IoCartSharp />
              </button>
              <button className="cursor-pointer hover:text-primary">
                <MdOutlineLightMode />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
