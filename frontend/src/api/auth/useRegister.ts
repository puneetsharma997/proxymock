import { useMutation } from "@tanstack/react-query";
import api from "../../lib/axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import type { AuthResponse } from "./useLogin";
import { useAuthStore } from "../../store";

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

// useRegister custom hook for signup api
export const useRegister = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: async (payload: RegisterPayload) => {
      const response = await api.post<AuthResponse>("/auth/register", payload);
      return response?.data;
    },

    onSuccess: (data) => {
      setAuth(data?.user, data?.token);
      toast.success("Account created successfully.");
      navigate("/projects");
    },
  });
};