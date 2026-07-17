"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  Box,
  Paper,
  Typography,
} from "@mui/material";

import { useTheme } from "next-themes";
import { useParams } from "next/navigation";

import Sidebar from "@/components/sidebar/Sidebar";
import Topbar from "@/components/navbar/Topbar";
import ChatWindow from "@/components/chat/ChatWindow";

import {
  getConversation,
  saveMessage,
} from "@/services/chatService";

import {
  connectSocket,
  getSocket,
  disconnectSocket,
} from "@/services/socketService";

const links = [
  {
    name: "Dashboard",
    href: "/customer/dashboard",
  },
  {
    name: "Tailors",
    href: "/customer/tailors",
  },
  {
    name: "Orders",
    href: "/customer/orders",
  },
  {
    name: "Chat",
    href: "/customer/chat",
  },
  {
    name: "Profile",
    href: "/customer/profile",
  },
];

interface Message {
  id: number;
  text: string;
  senderId: number;
}

interface ConversationItem {
  Id: number;
  Message: string;
  SenderId: number;
}

export default function CustomerChatPage() {

  const { resolvedTheme } =
    useTheme();

  const isDark =
    resolvedTheme === "dark";

  const params =
    useParams();

  const sellerId =
    Number(params.sellerId);

  const user =
    typeof window !== "undefined"
      ? JSON.parse(
          localStorage.getItem("user") ||
            "{}"
        )
      : null;

  const currentUserId =
    user?.id;

  const [messages, setMessages] =
    useState<Message[]>([]);

  // Load previous conversation

  useEffect(() => {

    if (
      !currentUserId ||
      !sellerId
    ) {
      return;
    }

    const loadConversation =
      async () => {

        try {

          const response =
            await getConversation(
              sellerId
            );

          setMessages(

            response.data.map(
              (item: ConversationItem) => ({

                id: item.Id,

                text:
                  item.Message,

                senderId:
                  item.SenderId,

              })

            )

          );

        } catch (error) {

          console.log(error);

        }

      };

    loadConversation();

  }, [
    currentUserId,
    sellerId,
  ]);

  // Socket

  useEffect(() => {

    if (!currentUserId)
      return;

    const socket =
      connectSocket(
        currentUserId
      );

    socket.off(
      "receiveMessage"
    );

    socket.on(
      "receiveMessage",
      (data) => {

        if (

          data.senderId !==
            sellerId &&

          data.receiverId !==
            sellerId

        ) {
          return;
        }

        setMessages(
          (prev) => {

            const exists =
              prev.some(
                (m) =>

                  m.text ===
                    data.text &&

                  m.senderId ===
                    data.senderId
              );

            if (exists)
              return prev;

            return [

              ...prev,

              {

                id:
                  Date.now(),

                text:
                  data.text,

                senderId:
                  data.senderId,

              },

            ];

          }
        );

      }
    );

    return () => {

      disconnectSocket();

    };

  }, [
    currentUserId,
    sellerId,
  ]);

  const sendMessage =
    async (
      text: string
    ) => {

      if (!text.trim())
        return;

      try {

        await saveMessage(
          sellerId,
          text
        );

        const socket =
          getSocket();

        socket?.emit(
          "sendMessage",
          {

            text,

            senderId:
              currentUserId,

            receiverId:
              sellerId,

          }
        );

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",

        background: isDark

          ? "linear-gradient(135deg,#0f172a 0%,#111827 50%,#1e293b 100%)"

          : "linear-gradient(135deg,#f8fafc 0%,#f1f5f9 50%,#e2e8f0 100%)",
      }}
    >

      <Sidebar
        links={links}
      />

      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection:
            "column",
        }}
      >

        <Topbar />

        <Box
          sx={{
            p: 3,
            flex: 1,
          }}
        >

          <Paper
            elevation={0}
            sx={{
              height:
                "calc(100vh - 120px)",

              borderRadius: 5,

              overflow:
                "hidden",

              border: isDark

                ? "1px solid #334155"

                : "1px solid #e2e8f0",

              background: isDark

                ? "rgba(30,41,59,.85)"

                : "rgba(255,255,255,.95)",

              backdropFilter:
                "blur(12px)",

              display: "flex",

              flexDirection:
                "column",
            }}
          >

            <Box
              sx={{
                p: 2,

                borderBottom:
                  isDark

                    ? "1px solid #334155"

                    : "1px solid #e2e8f0",
              }}
            >

              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                }}
              >
                Tailor Chat
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                Tailor ID: {sellerId}
              </Typography>

            </Box>

            <Box
              sx={{
                flex: 1,
              }}
            >

              <ChatWindow
                messages={
                  messages
                }
                currentUserId={
                  currentUserId
                }
                onSend={
                  sendMessage
                }
              />

            </Box>

          </Paper>

        </Box>

      </Box>

    </Box>

  );

}