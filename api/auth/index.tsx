import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "..";

const useSignUp = () => {
  return useMutation<AUTH.RegisterRes, Error, AUTH.RegisterReq>({
    mutationFn: async (data) => {
      const response = await api.post("/auth/register", data);
      return response.data;
    },
  });
};

const useSignIn = () => {
  return useMutation<AUTH.LoginRes, Error, AUTH.LoginReq>({
    mutationFn: async (data) => {
      const response = await api.post("/auth/login", data);
      return response.data;
    },
  });
};

const useGetCurrentUser = () => {
  return useQuery<AUTH.MeRes, AUTH.MeReq>({
    queryKey: ["currentUser"],
    queryFn: async () => {
      const response = await api.get("/auth/me");
      return response.data;
    },
  });
};

export { useSignUp, useSignIn, useGetCurrentUser };