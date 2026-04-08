import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "..";

// ─── GET ──────────────────────────────────────────────────────────────────

const useGetCategories = () => {
  return useQuery<CATEGORY.GetCategoriesRes>({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await api.get<CATEGORY.GetCategoriesRes>("/categories/get");
      return res.data;
    },
  });
};

const useGetCategoryById = (id: number) => {
  return useQuery<CATEGORY.GetCategoryByIdRes>({
    queryKey: ["categories", id],
    queryFn: async () => {
      const res = await api.get<CATEGORY.GetCategoryByIdRes>(`/categories/get/${id}`);
      return res.data;
    },
    enabled: !!id,
  });
};

// ─── CATEGORY MUTATIONS ───────────────────────────────────────────────────

const useCreateCategory = () => {
  const queryClient = useQueryClient();
  return useMutation<CATEGORY.CreateCategoryRes, Error, CATEGORY.CreateCategoryReq>({
    mutationFn: async ({ name }) => {
      const res = await api.post<CATEGORY.CreateCategoryRes>("/categories/post", { name });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.invalidateQueries({ queryKey: ["prices"] });
    },
  });
};

const useUpdateCategory = () => {
  const queryClient = useQueryClient();
  return useMutation<CATEGORY.UpdateCategoryRes, Error, CATEGORY.UpdateCategoryReq>({
    mutationFn: async ({ id, name }) => {
      const res = await api.put<CATEGORY.UpdateCategoryRes>(`/categories/update/${id}`, { name });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.invalidateQueries({ queryKey: ["prices"] });
    },
  });
};

const useDeleteCategory = () => {
  const queryClient = useQueryClient();
  return useMutation<CATEGORY.DeleteCategoryRes, Error, number>({
    mutationFn: async (id) => {
      const res = await api.delete<CATEGORY.DeleteCategoryRes>(`/categories/delete/${id}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.invalidateQueries({ queryKey: ["prices"] });
    },
  });
};

// ─── SERVICE MUTATIONS ────────────────────────────────────────────────────

const useCreateService = () => {
  const queryClient = useQueryClient();
  return useMutation<CATEGORY.CreateServiceRes, Error, CATEGORY.CreateServiceReq>({
    mutationFn: async (body) => {
      const res = await api.post<CATEGORY.CreateServiceRes>("/services/post", body);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.invalidateQueries({ queryKey: ["prices"] });
    },
  });
};

const useUpdateService = () => {
  const queryClient = useQueryClient();
  return useMutation<CATEGORY.UpdateServiceRes, Error, CATEGORY.UpdateServiceReq>({
    mutationFn: async ({ id, ...body }) => {
      const res = await api.put<CATEGORY.UpdateServiceRes>(`/services/update/${id}`, body);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.invalidateQueries({ queryKey: ["prices"] });
    },
  });
};

const useDeleteService = () => {
  const queryClient = useQueryClient();
  return useMutation<CATEGORY.DeleteServiceRes, Error, number>({
    mutationFn: async (id) => {
      const res = await api.delete<CATEGORY.DeleteServiceRes>(`/services/delete/${id}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.invalidateQueries({ queryKey: ["prices"] });
    },
  });
};

export {
  useGetCategories,
  useGetCategoryById,
  useCreateCategory,
  useUpdateCategory,
  useDeleteCategory,
  useCreateService,
  useUpdateService,
  useDeleteService,
};