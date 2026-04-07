import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CustomButtons from "../../components/CustomButtons";

const ProductDetailsPage = () => {
  const { id } = useParams(); // url sa product id
  const [product, setProduct] = useState(null);
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchProduct();
  }, [id]);

  if (!product) return <p>loading...</p>;
  return (
    <div className=" flex flex-col md:flex-row mt-20 mx-4 md:ml-6 gap-6">
      <div className=" border border-gray-300 w-full md:max-w-xs text-center">
        <img src={product.thumbnail} alt={product.title} className="w-full" />
      </div>
      <div className="  mt-6 md:mt-10 md:ml-8">
        <h4 className=" text-2xl md:text-4xl font-serif">{product.title}</h4>
        <p className=" text-xl md:text-3xl font-mono">
          Price: ${product.price}
        </p>
        <p className="font-serif mt-2">{product.description}</p>
        <CustomButtons
          label="Add to cart"
          type="button"
          color="danger"
          variant="solid "
          className="mt-4"
        />
      </div>
    </div>
  );
};

export default ProductDetailsPage;
