import { useDispatch } from "react-redux";
import { removeFromCart } from "../../store/slices/cart-slice";
import { AiOutlineDelete } from "react-icons/ai";

export default function CartTile({ cartItem }) {
  const dispatch = useDispatch();

  function handleRemoveFromCart() {
    dispatch(removeFromCart(cartItem.id));
  }
  return (
    <div className="group flex items-center bg-gray-100 py-4 rounded-2xl">
      <img
        src={cartItem?.image}
        alt={cartItem?.title}
        className="object-contain p-2 box-content h-[100px] w-[100px] group"
        loading="lazy"
      />

      <div>
        <h1 className="w-40 text-gray-700 text-start ">{cartItem?.title}</h1>
        <div className="flex items-center justify-start gap-2">
          <span>price : ${cartItem?.price}</span>
          <AiOutlineDelete
            onClick={handleRemoveFromCart}
            className="hover:bg-red-700/40 p-0 m-0 rounded-xs cursor-pointer duration-150"
          />
        </div>
      </div>
    </div>
  );
}
