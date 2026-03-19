namespace PRICE {
    interface IPriceItem {
        name: string;
        price: string;
    }

    interface IPrice {
        id: number;
        title: string;
        items: IPriceItem[];
        createdAt: string;
        updatedAt: string;
    }

    interface GetPricesRes {
        success: boolean;
        data: IPrice[];
    }
}