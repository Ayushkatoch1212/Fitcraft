"use client";

import { useEffect, useState } from "react";
import { Box, Paper, Typography, useTheme, Avatar } from "@mui/material";
import QuestionAnswerIcon from "@mui/icons-material/QuestionAnswer";
import { useParams } from "next/navigation";

import Sidebar from "@/components/sidebar/Sidebar";
import Topbar from "@/components/navbar/Topbar";
import ChatWindow from "@/components/chat/ChatWindow";

import {
  connectSocket,
  getSocket,
  disconnectSocket,
} from "@/services/socketService";

import { getConversation, saveMessage } from "@/services/chatService";

const links = [
  { name: "Dashboard", href: "/seller/dashboard" },
  { name: "Orders", href: "/seller/orders" },
  { name: "Products", href: "/seller/products" },
  { name: "Chat", href: "/seller/chat" },
  { name: "Profile", href: "/seller/profile" },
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

interface ReceivedMessage {
  text: string;
  senderId: number;
}

export default function SellerChatPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const params = useParams();

  const customerId = Number(params.customerId);

  const user =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("user") || "{}")
      : null;

  const currentUserId = user?.id;

  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    if (!currentUserId) return;

    const loadConversation = async () => {
      try {
        const result = await getConversation(customerId);
        setMessages(
          result.data.map((item: ConversationItem) => ({
            id: item.Id,
            text: item.Message,
            senderId: item.SenderId,
          }))
        );
      } catch (error) {
        console.log(error);
      }
    };

    loadConversation();

    const socket = connectSocket(currentUserId);

    socket.on("receiveMessage", (data: ReceivedMessage) => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          text: data.text,
          senderId: data.senderId,
        },
      ]);
    });

    return () => {
      disconnectSocket();
    };
  }, [customerId, currentUserId]);

  const sendMessage = async (text: string) => {
    try {
      console.log({ customerId, currentUserId });
      await saveMessage(customerId, text);

      const socket = getSocket();
      socket?.emit("sendMessage", {
        senderId: currentUserId,
        receiverId: customerId,
        text,
      });

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          text,
          senderId: currentUserId,
        },
      ]);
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
          ? "linear-gradient(135deg, #0f172a 0%, #111827 50%, #1e293b 100%)"
          : "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%)",
      }}
    >
      <Sidebar links={links} />

      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Topbar />

        <Box
          sx={{
            p: { xs: 2, md: 3 },
            flex: 1,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Paper
            elevation={0}
            sx={{
              height: "calc(100vh - 120px)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              borderRadius: 5,
              backgroundColor: "background.paper",
              backgroundImage: "none",
              border: `1px solid ${theme.palette.divider}`,
              boxShadow: isDark
                ? "0 4px 20px 0 rgba(0,0,0,0.4)"
                : "0 4px 20px 0 rgba(148,163,184,0.08)",
            }}
          >
            {/* Header Box Wrapper */}
            <Box
              sx={{
                p: 2.5,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderBottom: `1px solid ${theme.palette.divider}`,
                background: isDark
                  ? "linear-gradient(to bottom, rgba(30,41,59,0.3), rgba(15,23,42,0.05))"
                  : "linear-gradient(to bottom, rgba(248,250,252,0.8), rgba(255,255,255,1))",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Avatar
                  sx={{
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    width: 42,
                    height: 42,
                  }}
                >
                  <QuestionAnswerIcon fontSize="small" />
                </Avatar>

                <Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      lineHeight: 1.2,
                      color: "text.primary",
                    }}
                  >
                    Customer Chat
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ fontWeight: 500, mt: 0.5 }}
                  >
                    Customer ID : <strong>{customerId || "N/A"}</strong>
                  </Typography>
                </Box>
              </Box>

              {/* Status Indicator */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: "success.main",
                    boxShadow: (theme) =>
                      `0 0 0 2px ${theme.palette.background.paper}, 0 0 8px 1px ${theme.palette.success.main}`,
                  }}
                />
                <Typography
                  variant="caption"
                  sx={{ fontWeight: 600, color: "text.secondary" }}
                >
                  Live Connection
                </Typography>
              </Box>
            </Box>

            {/* Chat Frame Container */}
            <Box
              sx={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                backgroundColor: isDark
                  ? "rgba(15,23,42,0.15)"
                  : "rgba(248,250,252,0.4)",
              }}
            >
              <ChatWindow
                messages={messages}
                currentUserId={currentUserId}
                onSend={sendMessage}
              />
            </Box>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}