import api from "./api";

export interface Message {
  Id: number;
  SenderId: number;
  ReceiverId: number;
  Message: string;
  CreatedAt: string;
}

export interface Conversation {
  Id: number;
  Name: string;
  Role: string;
  LastMessage: string;
  LastMessageTime: string;
}

export const getConversation = async (
  userId: number
) => {
  const response = await api.get(
    `/chat/conversation/${userId}`
  );

  return response.data;
};

export const saveMessage = async (
  receiverId: number,
  message: string
) => {
  const response = await api.post(
    "/chat/send",
    {
      receiverId,
      message,
    }
  );

  return response.data;
};

export const getConversations = async () => {
  const response = await api.get(
    "/chat/conversations"
  );

  return response.data;
};