import { Link, NavLink } from "react-router-dom";
import { AiOutlineHome } from "react-icons/ai";
import { useSelector } from "react-redux";
import { CgShoppingBag } from "react-icons/cg";

export default function Header() {
  const { cart } = useSelector((state) => state);
  return (
    <nav className="flex justify-between items-center py-8 container mx-auto flex-wrap  gap-5 lg:gap-0">
      <h2 className="text-2xl font-semibold">
        <NavLink to={"/"} className={" duration-300"}>
          Shoppingly
        </NavLink>
      </h2>
      <div className="small-devices lg:hidden flex items-center gap-5">
        <Link to={"/"}>
          <AiOutlineHome size={35} />
        </Link>
        <Link to={"/cart"} className="relative">
          <i className="absolute top-[-18px] text-red-500">
            {cart.length > 0 ? `+${cart.length}` : null}
          </i>
          <CgShoppingBag size={35} />
        </Link>
      </div>

      <ul className="hidden lg:flex gap-5">
        <li>
          <NavLink to={"/"} className={" duration-300"}>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to={"/cart"}
            className={"relative duration-300 flex items-center gap-1"}
          >
            Cart
            <i className="absolute top-[-18px] right-0 text-red-500">
              {cart.length > 0 ? `+${cart.length}` : null}
            </i>
            <CgShoppingBag />
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
