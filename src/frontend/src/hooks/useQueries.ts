import { useMutation, useQuery } from "@tanstack/react-query";
import type { AgentWithoutPassword } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllAgents() {
  const { actor, isFetching } = useActor();
  return useQuery<AgentWithoutPassword[]>({
    queryKey: ["agents"],
    queryFn: async (): Promise<AgentWithoutPassword[]> => {
      if (!actor) return [];
      const result = await actor.getAllAgents();
      return result as AgentWithoutPassword[];
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAgentLogin() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      agentId,
      password,
    }: {
      agentId: string;
      password: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      const result = await actor.agentLogin(agentId, password);
      return result as AgentWithoutPassword | null;
    },
  });
}

export function useSubmitPartnerInquiry() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (params: {
      name: string;
      city: string;
      district: string;
      phone: string;
      investmentCapacity: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitPartnerInquiry(
        params.name,
        params.city,
        params.district,
        params.phone,
        params.investmentCapacity,
        params.message,
      );
    },
  });
}
