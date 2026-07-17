import api from "./api";

export interface CustomerProfile {
  Id: number;
  Name: string;
  Email: string;
  PhoneNumber: string;
  Address: string;
  Gender: string;
}

export const getCustomerDashboard =
async () => {

  const response =
    await api.get(
      "/customers/dashboard"
    );

  return response.data;
};

export const getCustomerProfile =
  async () => {

    const response =
      await api.get(
        "/customers/profile"
      );

    return response.data;
};

export const updateCustomerProfile =
  async (data: {
    address: string;
    gender: string;
  }) => {

    const response =
      await api.put(
        "/customers/profile",
        data
      );

    return response.data;
};


export const changePassword =
async (data:{
  currentPassword:string;
  newPassword:string;
}) => {

  const response =
    await api.put(
      "/customers/change-password",
      data
    );

  return response.data;
};