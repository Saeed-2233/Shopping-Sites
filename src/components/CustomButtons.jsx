import React from "react";
import { Button, ConfigProvider, Flex } from "antd";

const CustomButtons = ({ label, type, color, variant, onClick }) => {
  return (
    <div>
      <Button
        color={color}
        variant={variant}
        label={label}
        type={type}
        onClick={onClick}
      >
        <div className="text-black font-bold">{label}</div>
      </Button>
    </div>
  );
};

export default CustomButtons;
