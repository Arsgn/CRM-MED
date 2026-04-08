import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '..';

interface CreateDoctorReq {
  name: string;
  phone?: string;
  speciality: string;
  cabinet?: string;
  experience?: number;
}

const useGetDoctors = () =>
  useQuery<DOCTORS.GetDoctorsRes>({
    queryKey: ['doctors'],
    queryFn: async () => {
      const res = await api.get('/doctors/get');
      return res.data;
    },
  });

const useCreateDoctor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateDoctorReq) => {
      const res = await api.post("/doctors/post", data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["doctors"] });
    },
  });
};

const useDeleteDoctor = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const res = await api.delete(`/doctors/delete/${id}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['doctors'] });
    },
  });
};

export { useGetDoctors, useCreateDoctor, useDeleteDoctor };

