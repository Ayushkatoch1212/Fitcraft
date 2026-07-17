"use client";

import { useState, KeyboardEvent } from "react";
import { Box, TextField, IconButton, useTheme } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import MessageBubble from "./MessageBubble";

interface ChatWindowProps {
  messages: {
    id: number;
    text: string;
    senderId: number;
  }[];
  currentUserId: number;
  onSend: (message: string) => void;
}

export default function ChatWindow({
  messages,
  currentUserId,
  onSend,
}: ChatWindowProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [message, setMessage] = useState("");

  const sendMessage = () => {
    if (!message.trim()) return;
    onSend(message);
    setMessage("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflow: "hidden",
      }}
    >
      {/* Scrollable Chat Area */}
      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          p: 3,
          display: "flex",
          flexDirection: "column",
          gap: 2,
          // Custom clean scrollbars for light/dark viewports
          "&::-webkit-scrollbar": {
            width: "6px",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
            borderRadius: "4px",
          },
        }}
      >
        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            message={msg.text}
            isOwnMessage={msg.senderId === currentUserId}
          />
        ))}
      </Box>

      {/* Input Action Panel Bar */}
      <Box
        sx={{
          p: 2,
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          borderTop: `1px solid ${theme.palette.divider}`,
          backgroundColor: isDark ? "rgba(15,23,42,0.3)" : "rgba(255,255,255,0.8)",
        }}
      >
        <TextField
          fullWidth
          size="small"
          placeholder="Type message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          slotProps={{
            htmlInput: {
              style: {
                color: theme.palette.text.primary,
              },
            },
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 3,
              backgroundColor: isDark ? "rgba(15,23,42,0.6)" : "#fff",
              "& fieldset": {
                borderColor: theme.palette.divider,
              },
              "&:hover fieldset": {
                borderColor: isDark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.2)",
              },
            },
          }}
        />

        <IconButton
          onClick={sendMessage}
          disabled={!message.trim()}
          color="primary"
          sx={{
            p: 1.2,
            backgroundColor: message.trim() 
              ? "primary.main" 
              : (isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"),
            color: message.trim() ? "primary.contrastText" : "text.disabled",
            "&:hover": {
              backgroundColor: message.trim() ? "primary.dark" : undefined,
            },
            transition: "all 0.2s ease-in-out",
          }}
        >
          <SendIcon fontSize="small" />
        </IconButton>
      </Box>
    </Box>
  );
}