import { useEffect, useState } from "react";

const useFetch = (url) => {
  let [data, setData] = useState(null);
  let [error, setError] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      fetch(url)
        .then((response) => {
          if (!response.ok) {
            throw Error("Data is not coming dude..");
          }
          return response.json();
        })
        .then((dataFetched) => setData(dataFetched))
        .catch((err) => {
          console.log(err.message);
          setError(err.message);
        });
    }, 2000);
    console.log("Data fetching from local server at port 3000");
  }, []);

  return [data,error];
};

export default useFetch;