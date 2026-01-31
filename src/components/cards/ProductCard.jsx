
import Image from "next/image";
import Link from "next/link";
import { FaStar, FaShoppingCart } from "react-icons/fa";

const ProductCard = ({ product }) => {
  if (!product) return null;
  console.log(product)
  const {
    title,
    image,
    price,
    discount,
    ratings,
    reviews,
    sold,
    _id,
  } = product;

  const discountedPrice = discount
    ? Math.round(price - (price * discount) / 100)
    : price;

  return (
    <div className="card bg-base-100 shadow-md hover:shadow-xl transition">
      <figure className="p-4">
        <Image
          src={image}
          alt={title}
          width={300}
          height={200}
          className="rounded-md object-contain h-[180px]"
        />
      </figure>

      <div className="card-body p-4">
        <h2 className="card-title text-base line-clamp-2">
          {title}
        </h2>

        <div className="flex items-center gap-2 text-sm">
          <FaStar className="text-warning" />
          <span className="font-medium">{ratings}</span>
          <span className="text-gray-400">
            ({reviews} reviews)
          </span>
        </div>

        <p className="text-sm text-gray-500">
          Sold: <span className="font-medium">{sold}</span>
        </p>

        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-primary">
            ৳{discountedPrice}
          </span>
          {discount > 0 && (
            <span className="line-through text-sm text-gray-400">
              ৳{price}
            </span>
          )}
        </div>

        <button className="btn btn-primary btn-sm mt-3 w-full">
          <FaShoppingCart />
          Add to Cart
        </button>
        <Link href={`/products/${_id}`}>
        <button className="btn btn-primary btn-sm mt-3 w-full">View Details</button>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
