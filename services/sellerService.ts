import api from "./api";
export interface SellerProfile {
  Id: number;
  Name: string;
  Email: string;
  PhoneNumber: string;
  Age: number;
  Address: string;
  ExperienceYears: number;
  Skills: string;
  Bio: string;
  Specialization: string;
  ProfileImage: string;
}
  export interface UpdateSellerProfileDto {
  age: number;
  address: string;
  experienceYears: number;
  skills: string;
  bio: string;
  specialization: string;
  profileImage: string;
}

export const getAllTailors = async () => {
  const response = await api.get(
    "/sellers/all"
  );

  return response.data;
};

export const getTailorById = async (
  id: number
) => {
  const response = await api.get(
    `/sellers/${id}`
  );

  return response.data;
};


export const getSellerDashboard =
  async () => {

    const response =
      await api.get(
        "/sellers/dashboard"
      );

    return response.data;
};

export const getSellerProfile =
  async () => {

    const response =
      await api.get(
        "/sellers/profile"
      );

    return response.data;
  };





export const updateSellerProfile =
async (
formData:FormData
)=>{

const response =
await api.put(
"/sellers/profile",
formData,
{
headers:{
"Content-Type":
"multipart/form-data",
},
}
);

return response.data;

};