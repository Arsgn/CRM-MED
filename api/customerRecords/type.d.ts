namespace CUSTOMER_RECORDS {
  interface IPatient {
    id: number;
    fullName: string;
    phone: string | null;
    birthDate: string | null;
    gender: string | null;
    deletedAt: string | null;
    createdAt: string;
    updatedAt: string;
  }

  interface GetPatientsRes {
    success: boolean;
    data: IPatient[];
  }

  interface GetPatientRes {
    success: boolean;
    data: IPatient;
  }

  interface CreatePatientReq {
    fullName: string;
    phone?: string;
    birthDate?: string;
    gender?: string;
  }

  interface DeletePatientRes {
    success: boolean;
    message: string;
  }
}