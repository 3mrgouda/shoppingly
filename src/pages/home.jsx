import { PuffLoader } from "react-spinners";
import useFetch from "../components/use-fetch";
import ProductTile from "../components/product-tile";
export default function Home() {
  const { data, pending } = useFetch("https://fakestoreapi.com/products");

  return (
    <div>
      {pending ? (
        <div className="h-[20vh] lg:h-[40vh] w-full flex justify-center items-center">
          <PuffLoader />
        </div>
      ) : (
        <div className="min-h-[80vh] grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 space-x-5 space-y-10  ">
          {data && data.length
            ? data.map((item) => <ProductTile product={item} />)
            : null}
        </div>
      )}
    </div>
  );
}
