import React from "react";
import { CiShoppingCart } from "react-icons/ci";

const Navbar = ({ cartQuantity = 0 }) => {
  return (
    <nav className="bg-white shadow-md px-6 py-4">
      <div className="relative  w-fit">
        <CiShoppingCart size={25} />
        {cartQuantity > 0 && (
          <span
            className={`absolute top-[-10px] ${cartQuantity > 99 ? "text-sm" : "text-[16px]"}   w-7 h-7 flex justify-center items-center rounded-full bg-red-500 text-white right-[-5px]`}
          >
            {cartQuantity > 99 ? "99+" : cartQuantity}
          </span>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
