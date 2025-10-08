// Import Icons
import { FaCarSide } from "react-icons/fa";
import { FaHeadphonesAlt } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import { FaWallet } from "react-icons/fa";

const Services = () => {
  const serviceData = [
    {
      id: 1,
      icon: <FaCarSide className="text-4xl md:text-5xl text-primary" />,
      title: "Free Shipping",
      description: "Free Shipping on All Orders",
    },
    {
      id: 2,
      icon: <FaHeadphonesAlt className="text-4xl md:text-5xl text-primary" />,
      title: "Online Support 24/7",
      description: "Technical Support 24/7",
    },
    {
      id: 3,
      icon: <FaWallet className="text-4xl md:text-5xl text-primary" />,
      title: "Secure Payment",
      description: "All Payment Secure",
    },
    {
      id: 4,
      icon: <FaCheckCircle className="text-4xl md:text-5xl text-primary" />,
      title: "Safe Money",
      description: "30 Days Money Back",
    },
  ];
  return (
    <div>
      <div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 gap-y-10">
          {serviceData.map((data) => (
            <div>
              {data.icon}
              <div className="font-semibold">{data.title}</div>
              <div>{data.description}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
