import { useQuery } from "@tanstack/react-query";
import {
  loginUser,
  registerUser,
  forgotPassword,
  resetPassword,
  getProfile,
  updateProfile,
  changePassword,
  deleteAccount,
  sendFeedback,
  getPortals,
  getRoles,
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
} from "../API/apis";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getReminders,
  readFollowUps,
  saveFollowUps,
  toDateString,
} from "../../utils/reminders";
import { getCurrentUser } from "../../utils/session";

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

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: forgotPassword,
  });
};

export const useResetPassword = () => {
  return useMutation({
    mutationFn: resetPassword,
  });
};

export const useProfile = () => {
  return useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
    staleTime: 5 * 60 * 1000,
    // The menu also shows on public pages, where nobody may be logged in.
    enabled: Boolean(getCurrentUser()),
  });
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateProfile,
    onSuccess: (profile) => queryClient.setQueryData(["profile"], profile),
  });
};

export const useChangePassword = () => {
  return useMutation({
    mutationFn: changePassword,
  });
};

export const useDeleteAccount = () => {
  return useMutation({
    mutationFn: deleteAccount,
  });
};

export const useSendFeedback = () => {
  return useMutation({
    mutationFn: sendFeedback,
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
    // The menu counts reminders on public pages too, where nobody may be logged in.
    enabled: Boolean(getCurrentUser()),
  });
};

export const useReminders = () => {
  const queryClient = useQueryClient();
  const { data: applications = [] } = useApplications();
  // Kept in the query cache so the page and the menu count update together.
  const { data: followUps } = useQuery({
    queryKey: ["followUps"],
    queryFn: readFollowUps,
    initialData: readFollowUps,
  });
  const today = toDateString(new Date());

  const save = (newFollowUps) => {
    saveFollowUps(newFollowUps);
    queryClient.setQueryData(["followUps"], newFollowUps);
  };

  return {
    reminders: getReminders(applications, followUps, today),
    // Returns a function that undoes it.
    setFollowedUp: (id) => {
      save({ ...followUps, [id]: today });
      return () => save(followUps);
    },
  };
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
