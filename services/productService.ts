import api from "./api";

export interface Product {
  Id: number;
  SellerId: number;
  Name: string;
  Description: string;
  Price: number;
  Stock: number;
  ImageUrl: string;
  CreatedAt?: string;
}

export interface CreateProductDto {
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
}

export const getSellerProducts =
  async () => {

    const response =
      await api.get(
        "/products/my-products"
      );

    return response.data;
  };

export const createProduct =
  async (
    data: CreateProductDto
  ) => {

    const response =
      await api.post(
        "/products/create",
        data
      );

    return response.data;
  };

export const deleteProduct =
  async (
    id: number
  ) => {

    const response =
      await api.delete(
        `/products/${id}`
      );

    return response.data;
  };