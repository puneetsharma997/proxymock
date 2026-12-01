import { useMutation } from "@tanstack/react-query";
import api from "../../lib/axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import type { AuthResponse } from "./useLogin";
import { useAuthStore } from "../../store";

interface GoogleAuthPayload {
  credential: string;
}

// useGoogleAuth custom hook for google login/signup
export const useGoogleAuth = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: async (payload: GoogleAuthPayload) => {
      const response = await api.post<AuthResponse>("/auth/google", payload);
      return response?.data;
    },

    onSuccess: (data) => {
      setAuth(data?.user, data?.token)
      toast.success("Logged in with Google.");
      navigate("/projects");
    },
  });
};