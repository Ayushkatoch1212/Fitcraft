import api from "./api";

export const getUsers =
  async () => {

    const response =
      await api.get(
        "/admin/users"
      );

    return response.data;
};

export const getOrders =
  async () => {

    const response =
      await api.get(
        "/admin/orders"
      );

    return response.data;
};

export const getPayments =
  async () => {

    const response =
      await api.get(
        "/admin/payments"
      );

    return response.data;
};