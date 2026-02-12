import { useQuery } from "@tanstack/react-query";
import { getPortals, getRoles } from "../api/apis";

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
