import api from "./api";

export interface RegisterUserData {
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
  role: "customer" | "seller" | "admin";
}

export interface LoginUserData {
  email: string;
  password: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phoneNumber?: string;
  role: "customer" | "seller" | "admin";
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token: string;
  user: User;
}

export const registerUser = async (
  data: RegisterUserData
): Promise<AuthResponse> => {
  const response = await api.post(
    "/auth/register",
    data
  );

  return response.data;
};

export const loginUser = async (
  data: LoginUserData
): Promise<AuthResponse> => {
  const response = await api.post(
    "/auth/login",
    data
  );

  const authData = response.data;

  if (typeof window !== "undefined") {
    localStorage.setItem(
      "token",
      authData.token
    );

    localStorage.setItem(
      "user",
      JSON.stringify(authData.user)
    );
  }

  return authData;
};

export const logoutUser = async (): Promise<void> => {
  try {
    await api.post("/auth/logout");
  } catch {
    // Ignore backend logout failure
  }

  if (typeof window !== "undefined") {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
};

export const getCurrentUser = async (): Promise<{
  success: boolean;
  user: User;
}> => {
  const response = await api.get(
    "/auth/me"
  );

  return response.data;
};

export const getStoredUser = (): User | null => {
  if (typeof window === "undefined") {
    return null;
  }

  const user =
    localStorage.getItem("user");

  return user
    ? JSON.parse(user)
    : null;
};

export const isAuthenticated = (): boolean => {
  if (typeof window === "undefined") {
    return false;
  }

  return !!localStorage.getItem(
    "token"
  );
};