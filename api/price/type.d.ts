namespace PRICE {
  interface IService {
    id: number;
    name: string;
    price: number;
  }

  interface ICategory {
    id: number;
    name: string;
    services: IService[];
  }

  interface GetPricesRes {
    success: boolean;
    data: ICategory[];
  }
}