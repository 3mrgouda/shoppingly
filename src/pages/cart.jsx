import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartTile from "../components/cart-tile";

export default function Cart() {
  const [totalCart, setTotalCart] = useState(0);
  const { cart } = useSelector((state) => state);

  useEffect(() => {
    setTotalCart(cart.reduce((prev, curr) => prev + curr.price, 0));
  });

  return (
    <div>
      {cart && cart.length ? (
        <div className="flex flex-col lg:flex-row justify-evenly">
          <div className=" grid grid-cols-1 w-fit space-y-5 mx-auto">
            {cart.map((cartItem) => (
              <CartTile cartItem={cartItem} />
            ))}
          </div>

          <div className=" flex flex-col  justify-center items-start p-5 space-y-5 mt-14 bg-gray-200 h-fit w-[250px] lg:w-sm mx-auto">
            <h1 className="font-bold text-lg text-gray-800">Amount :</h1>
            <p className="flex justify-between items-center w-full border-b-2 border-gray-700">
              <span className="text-gray-800 font-medium ">Total Items</span>
              <span className="text-gray-700">{cart.length} items</span>
            </p>
            <p className="flex justify-between items-center w-full border-b-2 border-gray-700">
              <span className="text-gray-800 font-medium ">Total Price</span>
              <span className="text-gray-700">${totalCart}</span>
            </p>
            <button className="bg-gray-700 text-white mx-auto border-2 rounded-lg w-fit p-2 font-ligth">
              Pay ${totalCart}
            </button>
          </div>
        </div>
      ) : (
        <div className="min-h-[80vh] flex flex-col items-center justify-center">
          <h1 className="text-gray-800 font-bold text-xl mb-2">
            Your cart is empty
          </h1>
          <Link
            to={"/"}
            className="bg-red-950 text-white border-2 rounded-lg font-bold p-4"
          >
            SHOP NOW
          </Link>
        </div>
      )}
    </div>
  );
}
