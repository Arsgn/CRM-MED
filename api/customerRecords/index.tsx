import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../categories";

const useGetPatients = () =>
  useQuery<CUSTOMER_RECORDS.GetPatientsRes>({
    queryKey: ["patients"],
    queryFn: async () => {
      const response =
        await api.get<CUSTOMER_RECORDS.GetPatientsRes>("/patients/get");
      return response.data;
    },
  });

const useGetPatient = (id: number) =>
  useQuery<CUSTOMER_RECORDS.GetPatientRes>({
    queryKey: ["patients", id],
    queryFn: async () => {
      const response = await api.get<CUSTOMER_RECORDS.GetPatientRes>(
        `/patients/get/${id}`,
      );
      return response.data;
    },
    enabled: !!id,
  });

const useCreatePatient = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CUSTOMER_RECORDS.CreatePatientReq) => {
      const response = await api.post("/patients/post", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["patients"] });
    },
  });
};

const useDeletePatient = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const response = await api.delete<CUSTOMER_RECORDS.DeletePatientRes>(
        `/patients/delete/${id}`,
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["patients"] });
    },
  });
};

export { useGetPatients, useGetPatient, useCreatePatient, useDeletePatient };
