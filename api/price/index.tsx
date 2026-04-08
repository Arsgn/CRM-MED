import { useQuery } from "@tanstack/react-query";
import { api } from "..";

const useGetPrices = () => {
  return useQuery<PRICE.GetPricesRes>({
    queryKey: ["prices"],
    queryFn: async () => {
      const res = await api.get<PRICE.GetPricesRes>("/categories/get");
      return res.data;
    },
  });
};

export { useGetPrices };