import useFetch from ".";

export default function UseFetchHookTest() {
  const { data, error, pending } = useFetch(
    "https://dummyjson.com/products?limit=20",
    {},
  );
  return (
    <div>
      <h2>use fetch hook</h2>
      {pending ? <p>loading data..</p> : null}
      {error ? <p>some error happened</p> : null}
      {data && data.products && data.products.length
        ? data.products.map((item) => {
            return <p>{item.title}</p>;
          })
        : null}
    </div>
  );
}
