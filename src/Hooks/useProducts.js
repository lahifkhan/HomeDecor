import axios from "axios";
import { useEffect, useState } from "react";

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [eror, setEror] = useState("");

  useEffect(() => {
    axios("../furnitureData.json")
      .then((data) => setProducts(data.data))
      .catch((err) => setEror(err))
      .finally(() => setLoading(true));
  }, []);

  return{products,loading,eror}
};
