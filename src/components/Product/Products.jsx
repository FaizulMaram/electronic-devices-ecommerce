import { Heading } from "../Shared/Heading";
import ProductCard from "./ProductCard";
import Image1 from "../../assets/hero/headphone.png";
import Image2 from "../../assets/hero/macbook.png";
import Image3 from "../../assets/hero/watch.png";
import Image4 from "../../assets/category/smartwatch2-removebg-preview.png";
import Image5 from "../../assets/category/earphone.png";
import Image6 from "../../assets/category/gaming.png";
import Image7 from "../../assets/category/speaker.png";
import Image8 from "../../assets/category/vr.png";

const Products = () => {
  const ProductData = [
    {
      id: 1,
      img: Image1,
      title: "Boat Headphone",
      price: "120",
      aosDelay: "0",
    },
    {
      id: 2,
      img: Image2,
      title: "Rocky Mountain",
      price: "420",
      aosDelay: "200",
    },
    {
      id: 3,
      img: Image3,
      title: "Goggles",
      price: "320",
      aosDelay: "400",
    },
    {
      id: 4,
      img: Image2,
      title: "Goggles",
      price: "320",
      aosDelay: "400",
    },
  ];
  const ProductData2 = [
    {
      id: 1,
      img: Image4,
      title: "Boat Headphone",
      price: "120",
      aosDelay: "0",
    },
    {
      id: 2,
      img: Image5,
      title: "Rocky Mountain",
      price: "420",
      aosDelay: "200",
    },
    {
      id: 3,
      img: Image6,
      title: "Goggles",
      price: "320",
      aosDelay: "400",
    },
    {
      id: 4,
      img: Image7,
      title: "Goggles",
      price: "320",
      aosDelay: "400",
    },
  ];
  return (
    <div>
      <div className="">
        <div className="grid">
          {/* Header */}
          <Heading title="Our Products" subtitle="Explore Our Products" />
          {/* Body */}
          <ProductCard data={ProductData} />
          <ProductCard data={ProductData2} />
        </div>
      </div>
    </div>
  );
};

export default Products;
