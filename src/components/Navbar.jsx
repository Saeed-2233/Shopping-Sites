import React from "react";
import { Layout, Input, Badge } from "antd";
import { SearchOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import { CiShoppingCart } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import IconSlider from "./IconSlider";
import CustomButtons from "./CustomButtons";
import { FaBasketShopping } from "react-icons/fa6";

// import formatPrice from "./FormatPrice";

const { Header } = Layout;

const Navbar = ({
  cartCount,
  setSearch,
  price,
  maxPrice,
  minPrice,
  setPrice,
  search,
}) => {
  const navigate = useNavigate();

  return (
    <>
      <div className="text-center pt-6">
        <div className="flex items-center justify-center gap-3 sm:gap-6">
          <FaBasketShopping
            className="text-3xl sm:text-4xl md:text-5xl pb-6  text-amber-900"
            size={110}
          />

          <h1 className="font-serif text-2xl sm:text-3xl md:text-5xl lg:text-6xl text-amber-900">
            Shopping Site
          </h1>
        </div>

        {/* <hr className="mt-4 mx-auto w-40 sm:w-56 md:w-72 border-amber-900" /> */}
      </div>

      <Header
        style={{ display: "flex", alignItems: "center", gap: "20px" }}
        className="border rounded-2xl mt-8 border-gray-400 max-w-3xl mx-auto"
      >
        {/* Logo / Brand */}
        <div style={{ color: "white", fontSize: "24px", fontWeight: "bold" }}>
          My Shop
        </div>

        {/* Search Input */}
        <Input
          placeholder="Search products..."
          prefix={<SearchOutlined />}
          style={{ width: "300px" }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Spacer to push cart icon right */}
        <div style={{ flexGrow: 1 }}></div>

        {/* Cart Icon with Badge */}
        <Badge count={cartCount} color="red">
          <ShoppingCartOutlined style={{ fontSize: "28px", color: "white" }} />
        </Badge>

        <div className="flex flex-row mr-10">
          <CiShoppingCart
            size={50}
            onClick={() => navigate("/cart")}
            cursor="pointer"
          />
        </div>
      </Header>
      <div className="max-w-xl mx-auto mt-6">
        <h3 className="flex justify-center text-2xl font-sans">
          Max Price: ${price}
        </h3>

        <IconSlider
          minPrice={minPrice}
          maxPrice={maxPrice}
          value={price}
          onChange={(value) => setPrice(Number(value))}
        />
        <div className="text-center">
          <CustomButtons
            label="Clear Filter"
            color="purple"
            variant="solid"
            onClick={() => {
              setSearch(""); // search input clear
              setPrice(maxPrice); // slider reset
            }}
          />
        </div>
      </div>
    </>
  );
};

export default Navbar;
