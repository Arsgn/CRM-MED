namespace CATEGORY {
  interface ICategory {
    id: number;
    name: string;
    createdAt: string;
    services: IService[];
  }

  interface IService {
    id: number;
    name: string;
    price: number;
    categoryId: number;
    createdAt: string;
    updatedAt: string;
  }

  interface GetCategoriesRes {
    success: boolean;
    data: ICategory[];
  }
  interface GetCategoryByIdRes {
    success: boolean;
    data: ICategory;
  }

  interface CreateCategoryReq {
    name: string;
  }
  interface CreateCategoryRes {
    success: boolean;
    data: ICategory;
  }

  interface UpdateCategoryReq {
    id: number;
    name: string;
  }
  interface UpdateCategoryRes {
    success: boolean;
    data: ICategory;
  }

  interface DeleteCategoryRes {
    success: boolean;
    message: string;
  }

  interface CreateServiceReq {
    name: string;
    price: number;
    categoryId: number;
  }
  interface CreateServiceRes {
    success: boolean;
    data: IService;
  }

  interface UpdateServiceReq {
    id: number;
    name?: string;
    price?: number;
  }
  interface UpdateServiceRes {
    success: boolean;
    data: IService;
  }

  interface DeleteServiceRes {
    success: boolean;
    message: string;
  }
}
