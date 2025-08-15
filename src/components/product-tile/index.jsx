import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../../store/slices/cart-slice";

export default function ProductTile({ product }) {
  const dispatch = useDispatch();
  const { cart } = useSelector((state) => state);

  function handleAddToCart() {
    dispatch(addToCart(product));
  }
  function handleRemoveFromCart() {
    dispatch(removeFromCart(product?.id));
  }

  return (
    <div className="group flex flex-col items-center bg-gray-100 py-4 rounded-2xl  gap-3">
      <div className="h-[180px] w-[180px] relative">
        <img
          src={product?.image}
          alt={product?.title}
          className="object-contain h-[180px] w-[180px] group group-hover:blur-md duration-150"
          loading="lazy"
        />
        <span className="absolute top-1 left-1 hidden group-hover:inline-flex items-center  justify-center group-hover:cursor-pointer w-full h-full stroking-text">
          ${product?.price}
        </span>
      </div>
      <div>
        <h1 className="w-40 mt-3 text-gray-700 truncate">{product?.title}</h1>
      </div>
      <div className="flex items-center justify-center w-full mt-5">
        <button
          onClick={
            cart.some((item) => item.id === product.id)
              ? handleRemoveFromCart
              : handleAddToCart
          }
          className="bg-gray-700 text-white border-2 rounded-lg w-fit px-2 font-ligth"
        >
          {cart.some((item) => item.id === product.id)
            ? "Remove from cart"
            : "Add to cart"}{" "}
          <span className="lg:hidden">${product?.price}</span>
        </button>
      </div>
    </div>
  );
}
