
import Image from "next/image";
import { getSingleProduct } from "@/actions/server/products";
import { FaStar } from "react-icons/fa";
import CardButton from "@/components/buttons/CardButton";




const ProductDetailsPage = async ({ params }) => {
  const { id } = await params;
  const product = await getSingleProduct(id);

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold text-red-500">
          Product Not Found
        </h2>
      </div>
    );
  }

  const {
    title,
    bangla,
    image,
    price,
    percentage,
    description,
    ratings,
    reviews,
    sold,
    info,
    qna,
  } = product;

  const discountedPrice = percentage
    ? Math.round(price - (price * percentage) / 100)
    : price;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="grid md:grid-cols-2 gap-10">
        
        {/* IMAGE */}
        <div className="bg-base-200 rounded-xl p-5">
          <Image
            src={image}
            alt={title}
            width={500}
            height={400}
            className="rounded-lg object-contain w-full h-[350px]"
          />
        </div>

        {/* DETAILS */}
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{title}</h1>
          <h2 className="text-xl text-gray-500">{bangla}</h2>

          <div className="flex items-center gap-2">
            <FaStar className="text-warning" />
            <span className="font-semibold">{ratings}</span>
            <span className="text-gray-400">
              ({reviews} reviews)
            </span>
            <span className="text-sm text-gray-500">
              • Sold {sold}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold text-primary">
              ৳{discountedPrice}
            </span>
            {percentage > 0 && (
              <>
                <span className="line-through text-gray-400">
                  ৳{price}
                </span>
                <span className="badge badge-error">
                  -{percentage}%
                </span>
              </>
            )}
          </div>

         <CardButton product={product}></CardButton>
        </div>
      </div>

      {/* DESCRIPTION */}
      <div className="mt-12">
        <h3 className="text-2xl font-bold mb-3">
          Product Description
        </h3>
        <p className="text-gray-600 leading-7">
          {description}
        </p>
      </div>

      {/* INFO LIST */}
      {info?.length > 0 && (
        <div className="mt-10">
          <h3 className="text-2xl font-bold mb-3">
            Product Information
          </h3>
          <ul className="list-disc pl-6 space-y-2">
            {info.map((item, index) => (
              <li key={index} className="text-gray-600">
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Q & A */}
      {qna?.length > 0 && (
        <div className="mt-10">
          <h3 className="text-2xl font-bold mb-5">
            Questions & Answers
          </h3>

          <div className="space-y-4">
            {qna.map((qa, index) => (
              <div
                key={index}
                className="p-4 border rounded-lg"
              >
                <p className="font-semibold">
                  Q: {qa.question}
                </p>
                <p className="text-gray-600 mt-1">
                  A: {qa.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailsPage;
