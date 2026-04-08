namespace DOCTORS {
  interface IDoctor {
    id: number;
    name: string;
    phone: string | null;
    email: string;
    role: string;
    doctorProfile: {
      speciality: string;
      cabinet: string | null;
      experience: number | null;
    } | null;
  }

  interface GetDoctorsRes {
    success: boolean;
    data: IDoctor[];
  }

  interface CreateDoctorReq {
    email: string;
    password: string;
    name: string;
    phone?: string;
    speciality: string;
    cabinet?: string;
    experience?: number;
  }
}
