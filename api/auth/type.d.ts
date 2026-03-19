interface User {
  id: number;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  role: "ADMIN" | "DOCTOR" | "RECEPTIONIST";
  createdAt: string;
  updatedAt: string;
}

namespace AUTH {
  // register
  type RegisterReq = {
    email: string;
    password: string;
    name: string;
    phone?: string;
    role: "ADMIN" | "DOCTOR" | "RECEPTIONIST";
    speciality?: string;
    experience?: number;
  };
  type RegisterRes = {
    success: boolean;
    data: {
      token: string;
      user: User;
    };
  };

  // login
  type LoginReq = {
    email: string;
    password: string;
  };
  type LoginRes = {
    success: boolean;
    data: {
      token: string;
      user: User;
    };
  };

  // me
  type MeRes = {
    success: boolean;
    data: User;
  };
  type MeReq = void;
}