import { Slider } from "antd";
const formatter = (value) => `${value}%`;

const IconSlider = ({ minPrice, maxPrice, value, onChange }) => {
  // console.log("minPrice: ", minPrice);
  // console.log("maxPrice: ", maxPrice);
  // console.log("value: ", value);

  return (
    <div className="max-w-70 m-auto">
      <Slider
        tooltip={{ formatter }}
        min={minPrice}
        max={maxPrice}
        value={value}
        onChange={onChange}
      />
      {/* <Slider tooltip={{ formatter: null }} /> */}
    </div>
  );
};
export default IconSlider;

// import React, { useMemo, useState } from "react";

// const PriceSlider = () => {
//   // const [product] = useState(product);
//   const [product, setProduct] = useState([]);
//   const [price, setPrice] = useState(0);

//   // 🔹 Max price calculate (best practice)
//   const maxPrice = useMemo(() => {
//     return Math.max(...product.map((p) => p.price));
//   }, [product]);

//   // 🔹 Slider first load pe max set
//   React.useEffect(() => {
//     setPrice(maxPrice);
//     // setProduct();
//   }, [maxPrice]);

//   // 🔹 Filter products by slider price
//   const filteredProducts = product.filter((product) => product.price <= price);

//   return (
//     <div style={{ width: "300px", margin: "20px auto" }}>
//       <h3>Price Filter</h3>

//       <p>
//         Max Price: <strong>${price}</strong>
//       </p>

//       <input
//         type="range"
//         min="0"
//         max={maxPrice}
//         value={price}
//         onChange={(e) => setPrice(Number(e.target.value))}
//         style={{ width: "100%" }}
//       />

//       <hr />

//       <h4>Products</h4>
//       {filteredProducts.length === 0 && <p>No products found</p>}

//       {filteredProducts.map((product) => (
//         <div key={product.id}>
//           {product.name} - ${product.price}
//         </div>
//       ))}
//     </div>
//   );
// };

// export default PriceSlider;
