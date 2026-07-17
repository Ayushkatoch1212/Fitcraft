import api from "./api";

export const createPaymentOrder =
  async (amount: number) => {

    const response =
      await api.post(
        "/payments/create-order",
        {
          amount,
        }
      );

    return response.data;
};

export const verifyPayment =
  async (data: unknown) => {

    const response =
      await api.post(
        "/payments/verify",
        data
      );

    return response.data;
};