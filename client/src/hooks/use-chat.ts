import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";

export function useChatMessages() {
  return useQuery({
    queryKey: ["/api/chat/messages"],
  });
}

export function useSendMessage() {
  return useMutation({
    mutationFn: async (messageData: { message: string; isFromUser: boolean }) => {
      const response = await apiRequest("POST", "/api/chat/messages", messageData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/chat/messages"] });
    },
  });
}

export function useDailyCheckIn() {
  return useQuery({
    queryKey: ["/api/chat/daily-checkin"],
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}

export function useClearChatHistory() {
  return useMutation({
    mutationFn: async () => {
      const response = await apiRequest("DELETE", "/api/chat/messages");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/chat/messages"] });
    },
  });
}
