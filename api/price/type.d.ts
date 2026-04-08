namespace PRICE {
  interface IService {
    id: number;
    name: string;
    price: number;
    categoryId: number;
    createdAt: string;
    updatedAt: string;
  }

  interface ICategory {
    id: number;
    name: string;
    createdAt: string;
    services: IService[];
  }

  interface GetPricesRes {
    success: boolean;
    data: ICategory[];
  }
}