import { useQuery } from "@tanstack/react-query";
import { api } from "..";

const useGetPrices = () => {
    return useQuery<PRICE.GetPricesRes>({
        queryKey: ["prices"],
        queryFn: async () => {
            const response = await api.get<PRICE.GetPricesRes>("/price");
            return response.data;
        },
    });
};

export { useGetPrices };