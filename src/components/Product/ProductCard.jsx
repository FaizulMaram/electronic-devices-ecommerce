import { Button } from "../Shared/Button";

const ProductCard = ({ data }) => {
  return (
    <div className="mb-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 place-items-center">
        {/* Card Section */}
        {data.map((data) => (
          <div key={data.id} className="group">
            <div className=" bg-gray-200 relative space-y-3">
              <img
                src={data.img}
                className="h-[180px] w-[260px] object-contain rounded-md"
              />
              {/* Hover */}
              <div
                className="hidden group-hover:flex absolute right-0 top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-full text-center h-full group-hover:
              backdrop-blur-sm justify-center items-center duration-200"
              >
                <Button text="Add to Cart" />
              </div>
            </div>
            <div className="leading-7 text-left">
              <h2 className="font-semibold"> {data.title} </h2>
              <h2 className="font-bold"> {data.price} </h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCard;
