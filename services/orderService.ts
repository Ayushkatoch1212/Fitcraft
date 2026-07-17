import api from "./api";

export interface CreateOrderDto {
  sellerId: number;
  clothType: string;
  fabricType: string;
  chestSize: number;
  waistSize: number;
  deliveryDate: string;
  additionalNotes: string;
}

export interface UpdateOrderDto {
  status: string;
  price: number;
}
export const createOrder = async (
  data: CreateOrderDto
) => {

  const response =
    await api.post(
      "/orders/create",
      data
    );

  return response.data;
};

export const getCustomerOrders =
  async () => {

    const response =
      await api.get(
        "/orders/customer"
      );

    return response.data;
};

export const getSellerOrders =
  async () => {

    const response =
      await api.get(
        "/orders/seller"
      );

    return response.data;
};

export const updateOrderStatus =
  async (
    id: number,
    data: UpdateOrderDto
  ) => {

    const response =
      await api.put(
        `/orders/status/${id}`,
        data
      );

    return response.data;
};
