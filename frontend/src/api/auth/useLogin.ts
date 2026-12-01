import { useMutation } from "@tanstack/react-query";
import api from "../../lib/axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuthStore } from "../../store";

interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    provider: "local" | "google";
  };
}

// useLogin custom hook for login api
export const useLogin = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: async (payload: LoginPayload) => {
      const response = await api.post<AuthResponse>("/auth/login", payload);
      return response?.data;
    },

    onSuccess: (data) => {
      setAuth(data?.user, data?.token);
      toast.success("Welcome back.");
      navigate("/projects");
    },
  });
};