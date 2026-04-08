import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '..';

const useGetAppointments = () =>
  useQuery<APPOINTMENTS.GetAppointmentsRes>({
    queryKey: ['appointments'],
    queryFn: async () => {
      const res = await api.get('/appointments'); 
      return res.data;
    },
  });

const useCreateAppointment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: APPOINTMENTS.CreateAppointmentReq) => {
      const res = await api.post('/appointments', payload); 
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
    },
  });
};

const useUpdateAppointment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<APPOINTMENTS.CreateAppointmentReq> }) => {
      const res = await api.put(`/appointments/${id}`, data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
    },
  });
};

const useDeleteAppointment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const res = await api.delete(`/appointments/${id}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
    },
  });
};

export { useGetAppointments, useCreateAppointment, useUpdateAppointment, useDeleteAppointment };