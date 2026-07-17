import api from "./api";

export interface CreateReviewDto {
  sellerId: number;
  rating: number;
  comment: string;
}

export const createReview =
  async (
    data: CreateReviewDto
  ) => {

    const response =
      await api.post(
        "/reviews/create",
        data
      );

    return response.data;
};

export const getSellerReviews =
  async (
    sellerId: number
  ) => {

    const response =
      await api.get(
        `/reviews/${sellerId}`
      );

    return response.data;
};