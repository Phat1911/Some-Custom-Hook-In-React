import axios from "axios";
import { useState, useEffect } from "react";

interface Todo {
  id: number;
  title: string;
}

const WithoutCustomHook = () => {
  const [data, setData] = useState<Todo[] | null>(null);

  useEffect(() => {
    (async () => {
        const res = await axios.get("https://jsonplaceholder.typicode.com/todos");
        const d = await res.data;
        setData(d);
    })();
  }, []);

  return (
    <>
      {data &&
        data.map((item) => {
          return <p key={item.id}>{item.title}</p>;
        })}
    </>
  );
};

export default WithoutCustomHook;