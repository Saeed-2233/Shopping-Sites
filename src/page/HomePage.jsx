import React, { useEffect, useState } from "react";
import CustomButtons from "../components/CustomButtons";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
// import IconSlider from "../components/IconSlider";
import { useCart } from "../context/CartContext";

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [price, setPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);

  const navigate = useNavigate();
  const { addToCart } = useCart();
  // let priceArr = products.map((currElem) => currElem.price);
  // console.log("Price List", priceArr);

  // let maxPrice = Math.max(...priceArr);
  // console.log("Max Price", maxPrice);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products");
        const data = await res.json(); // ana wali JSON string js obj ma convert ho gi
        setProducts(data.products);
        const prices = data.products.map((p) => p.price);
        const max = Math.max(...prices);
        const min = Math.min(...prices);

        setMaxPrice(max);
        setPrice(max); // slider start max se
        setMinPrice(min);
      } catch (error) {
        console.log("error fetching products: ", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      {/* <IconSlider /> */}
      <Navbar
        search={search}
        setSearch={setSearch}
        minPrice={minPrice}
        maxPrice={maxPrice}
        price={price}
        setPrice={setPrice}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-16 mt-4 cursor-pointer">
        {products
          .filter((product) =>
            product.title.toLowerCase().includes(search.toLowerCase())
          )
          // .filter((product) => product.price <= price || price === 0)

          .filter(
            (product) => product.price >= minPrice && product.price <= price
          )
          // .slice(0, 12)
          .map((product) => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <div className="border border-gray-400 w-full">
                <img src={product.thumbnail} alt={product.title} />
              </div>
              <div className="text-center mt-4">
                <h4 className="text-2xl md:text-xl font-serif">
                  {product.title}
                </h4>
                <p>Price: ${product.price}</p>
                <CustomButtons
                  label="Add to cart"
                  type="button"
                  color="danger"
                  variant="solid "
                  onClick={(e) => {
                    e.stopPropagation(); // card click se bachao
                    addToCart({
                      id: product?.id,
                      total: product?.total,
                      price: product?.price,
                      name: product?.title,
                      description: product?.description,
                    }); // ✅ cart me add hoga
                  }}
                />
              </div>
            </div>
          ))}
      </div>
    </>
  );
};

export default HomePage;
