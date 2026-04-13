import { useQuery } from "@tanstack/react-query";
import {
  loginUser,
  registerUser,
  getPortals,
  getRoles,
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
} from "../api/apis";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useLogin = () => {
  return useMutation({
    mutationFn: loginUser,
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: registerUser,
  });
};

export const usePortals = () => {
  return useQuery({
    queryKey: ["portals"],
    queryFn: getPortals,
    staleTime: 5 * 60 * 1000,
  });
};

export const useRoles = () => {
  return useQuery({
    queryKey: ["roles"],
    queryFn: getRoles,
    staleTime: 5 * 60 * 1000,
  });
};

export const useApplications = () => {
  return useQuery({
    queryKey: ["applications"],
    queryFn: getApplications,
    staleTime: 5 * 60 * 1000,
  });
};

export const useCreateApplication = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createApplication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["applications"] });
    },
  });
};

export const useUpdateApplication = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateApplication,

    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: ["applications"] });

      const previousData = queryClient.getQueryData(["applications"]);

      queryClient.setQueryData(["applications"], (old = []) =>
        old.map((app) => (app.id === id ? { ...app, ...data } : app)),
      );

      return { previousData };
    },

    onError: (err, variables, context) => {
      queryClient.setQueryData(["applications"], context.previousData);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["applications"] });
    },
  });
};

export const useDeleteApplication = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (applicationId) => deleteApplication(applicationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["applications"] });
    },
  });
};
