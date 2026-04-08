namespace APPOINTMENTS {
  interface IAppointment {
    id: number;
    date: string;
    timeStart: string;
    timeEnd: string;
    status: string;
    patient: {
      id: number;
      fullName: string;
    };
    doctor: {
      id: number;
      name: string;
      doctorProfile: {
        cabinet: string | null;
      } | null;
    };
    payment: {
      amount: number;
      method: "CASH" | "CARD";
      status: string;
    } | null;
    appointmentServices: {
      service: {
        name: string;
        category?: {
          name: string;
        };
      } | null;
    }[];
  }

  interface GetAppointmentsRes {
    success: boolean;
    data: IAppointment[];
  }

  interface CreateAppointmentReq {
    fullName: string;
    phone: string;
    birthDate: string;
    gender: string;
    doctorId: number;
    serviceId: number;
    status: "WAITING" | "SCHEDULED" | "CANCELLED";
    timeStart: string;
    timeEnd: string;
    paymentMethod: "CASH" | "CARD";
    amount: number;
  }
}
